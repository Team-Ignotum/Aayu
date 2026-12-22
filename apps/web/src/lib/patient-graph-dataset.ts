import type { DatasetColumnProfile } from "@/types/patient-graph-dataset";

const identifierColumnNames = new Set([
  "id",
  "patient_id",
  "patient_ref",
  "patient_name",
  "patient_reference",
  "record_id",
  "subject_id",
  "participant_id",
  "name",
  "full_name",
  "first_name",
  "last_name",
  "national_id",
  "nic",
  "email",
  "email_address",
  "phone",
  "phone_number",
  "contact_number",
  "address",
  "date_of_birth",
  "dob",
]);

const targetColumnNames = new Set([
  "ihd_status",
  "htn_risk",
  "target",
  "label",
  "outcome",
  "diagnosis",
  "heart_disease",
  "disease_status",
  "class",
]);

const binaryValues = new Set([
  "0",
  "1",
  "true",
  "false",
  "yes",
  "no",
  "y",
  "n",
]);

function normalizeColumnName(name: string) {
  return name
    .toLowerCase()
    .trim()
    .replace(/[\s-]+/g, "_");
}

function isMissingCell(value: unknown) {
  return (
    value === null ||
    value === undefined ||
    (typeof value === "string" && value.trim() === "")
  );
}

function normalizeCell(value: unknown) {
  return String(value).trim().toLowerCase();
}

function isNumericCell(value: unknown) {
  if (typeof value === "number") return Number.isFinite(value);
  if (typeof value !== "string" || value.trim() === "") return false;
  return Number.isFinite(Number(value));
}

function inferFeatureType(values: unknown[]): DatasetColumnProfile["dataType"] {
  if (values.length === 0) return "unknown";

  const distinctValues = new Set(values.map(normalizeCell));

  if (
    distinctValues.size <= 2 &&
    [...distinctValues].every((value) => binaryValues.has(value))
  ) {
    return "binary";
  }

  if (values.every(isNumericCell)) return "numeric";

  if (
    values.every(
      (value) =>
        typeof value === "string" ||
        typeof value === "number" ||
        typeof value === "boolean",
    )
  ) {
    return "categorical";
  }

  return "mixed";
}

export function profileDatasetColumns(
  columnNames: string[],
  dataRows: unknown[][],
): DatasetColumnProfile[] {
  return columnNames.map((name, columnIndex) => {
    const values = dataRows.map((row) => row[columnIndex]);
    const presentValues = values.filter((value) => !isMissingCell(value));
    const missingCount = values.length - presentValues.length;

    return {
      name,
      dataType: inferFeatureType(presentValues),
      missingCount,
      missingPercent:
        values.length === 0 ? 0 : (missingCount / values.length) * 100,
      uniqueCount: new Set(presentValues.map(normalizeCell)).size,
    };
  });
}

export function detectPotentialIdentifierColumns(
  profiles: DatasetColumnProfile[],
  observations: number,
): string[] {
  return profiles
    .filter((profile) => {
      const normalizedName = normalizeColumnName(profile.name);
      const namedIdentifier =
        identifierColumnNames.has(normalizedName) ||
        /(^|_)(id|identifier|reference|ref)(_|$)/.test(normalizedName);
      const highCardinality =
        observations >= 20 &&
        profile.uniqueCount >= Math.ceil(observations * 0.98);

      return namedIdentifier || highCardinality;
    })
    .map((profile) => profile.name);
}

export function detectPotentialTargetColumns(columnNames: string[]) {
  return columnNames.filter((name) =>
    targetColumnNames.has(normalizeColumnName(name)),
  );
}
