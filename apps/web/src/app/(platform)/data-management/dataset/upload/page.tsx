"use client";

import {
  useState,
  useRef,
  type ChangeEvent,
  type DragEvent,
} from "react";

import { useRouter } from "next/navigation";

import {
  CloudUpload,
  CheckCircle2,
  ShieldAlert,
  ShieldCheck,
  Loader2,
  AlertCircle,
  ArrowLeft,
} from "lucide-react";

import * as XLSX from "xlsx";

// ================= SHARED UI COMPONENTS =================

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";

import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";

import {
  Table,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
} from "@/components/ui/table";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";

// ================= DATASET TYPES =================

type DatasetInfo = {
  fileName: string;
  fileType: string;
  fileSize: string;
  records: number;
  columns: string[];
  identifiers: string[];
  previewRows: unknown[][];
};

const steps = [
  "Upload File",
  "Inspect Data",
  "Configure Dataset",
  "Review & Confirm",
];

// ================= MAIN PAGE =================

export default function Page() {
  const router = useRouter();

  const fileInputRef = useRef<HTMLInputElement>(null);

  // ================= STATE MANAGEMENT =================

  const [currentStep, setCurrentStep] = useState(1);

  const [dataset, setDataset] =
    useState<DatasetInfo | null>(null);

  const [datasetName, setDatasetName] = useState("");

  const [targetColumn, setTargetColumn] = useState("");

  const [privacyConfirmed, setPrivacyConfirmed] =
    useState(false);

  const [isDragging, setIsDragging] = useState(false);

  const [isProcessing, setIsProcessing] = useState(false);

  const [error, setError] = useState("");

  const [cancelOpen, setCancelOpen] = useState(false);

  // ================= FILE SIZE FORMAT =================

  const formatFileSize = (bytes: number) => {
    if (bytes >= 1024 * 1024) {
      return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
    }

    return `${(bytes / 1024).toFixed(1)} KB`;
  };

  // ================= FILE PROCESSING =================

  const processFile = async (file: File) => {
    if (isProcessing) return;

    setError("");
    setDataset(null);
    setDatasetName("");
    setTargetColumn("");
    setPrivacyConfirmed(false);
    setCurrentStep(1);

    const extension = file.name
      .split(".")
      .pop()
      ?.toUpperCase();

    // Validate file type

    if (extension !== "CSV" && extension !== "XLSX") {
      setError(
        "Invalid file format. Please upload a CSV or XLSX file."
      );
      return;
    }

    // Validate file size - Maximum 50 MB

    if (file.size > 50 * 1024 * 1024) {
      setError(
        "File size exceeds the maximum limit of 50 MB."
      );
      return;
    }

    // Validate empty file

    if (file.size === 0) {
      setError("The selected file is empty.");
      return;
    }

    setIsProcessing(true);
    setCurrentStep(2);

    try {
      // Read selected file

      const buffer = await file.arrayBuffer();

      const workbook = XLSX.read(buffer, {
        type: "array",
      });

      const sheetName = workbook.SheetNames[0];

      if (!sheetName) {
        throw new Error("No worksheet found.");
      }

      const worksheet = workbook.Sheets[sheetName];

      const rows = XLSX.utils.sheet_to_json<unknown[]>(
        worksheet,
        {
          header: 1,
          defval: null,
          blankrows: false,
        }
      );

      // Remove completely empty rows

      const validRows = rows.filter((row) =>
        row.some(
          (cell) =>
            cell !== null &&
            cell !== undefined &&
            String(cell).trim() !== ""
        )
      );

      if (validRows.length < 2) {
        throw new Error(
          "The dataset must contain column headers and at least one record."
        );
      }

      // Detect column headers

      const columns = validRows[0].map((cell) =>
        String(cell ?? "").trim()
      );

      if (columns.some((column) => column === "")) {
        throw new Error(
          "Every column must have a valid column name."
        );
      }

      const normalizedColumns = columns.map((column) =>
        column.toLowerCase()
      );

      if (
        new Set(normalizedColumns).size !== columns.length
      ) {
        throw new Error(
          "Duplicate column names were detected."
        );
      }

      // ================= RECORD COUNT =================

      const dataRows = validRows.slice(1);

      const recordCount = dataRows.length;

      // ================= IDENTIFIER DETECTION =================

      const identifierNames = [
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
      ];

      const normalize = (column: string) =>
        column
          .toLowerCase()
          .trim()
          .replace(/[\s-]+/g, "_");

      const identifiers = columns.filter((column) =>
        identifierNames.includes(normalize(column))
      );

      // ================= TARGET DETECTION =================

      const possibleTargets = [
        "ihd_status",
        "htn_risk",
        "target",
        "label",
        "outcome",
        "diagnosis",
        "heart_disease",
        "disease_status",
        "class",
      ];

      const targetCandidates = columns.filter(
        (column) =>
          possibleTargets.includes(normalize(column)) &&
          !identifiers.includes(column)
      );

      const detectedTarget =
        targetCandidates.length === 1
          ? targetCandidates[0]
          : "";

      // Store dataset information

      setDataset({
        fileName: file.name,
        fileType: extension,
        fileSize: formatFileSize(file.size),
        records: recordCount,
        columns,
        identifiers,
        previewRows: dataRows.slice(0, 10),
      });

      // Generate dataset name from file name

      setDatasetName(
        file.name
          .replace(/\.[^.]+$/, "")
          .replace(/[_-]/g, " ")
      );

      setTargetColumn(detectedTarget);

      // Move to configuration step

      setCurrentStep(3);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to process the selected dataset."
      );

      setCurrentStep(1);
    } finally {
      setIsProcessing(false);
    }
  };

  // ================= FILE INPUT =================

  const handleFileChange = async (
    event: ChangeEvent<HTMLInputElement>
  ) => {
    const input = event.currentTarget;
    const file = input.files?.[0];

    if (file) {
      await processFile(file);
    }

    input.value = "";
  };

  // ================= DRAG AND DROP =================

  const handleDragOver = (
    event: DragEvent<HTMLDivElement>
  ) => {
    event.preventDefault();

    if (!isProcessing) {
      setIsDragging(true);
    }
  };

  const handleDragLeave = (
    event: DragEvent<HTMLDivElement>
  ) => {
    event.preventDefault();

    setIsDragging(false);
  };

  const handleDrop = async (
    event: DragEvent<HTMLDivElement>
  ) => {
    event.preventDefault();

    setIsDragging(false);

    if (isProcessing) return;

    const file = event.dataTransfer.files?.[0];

    if (file) {
      await processFile(file);
    }
  };

  // ================= FEATURE COUNT =================

  const featureCount = dataset
    ? dataset.columns.filter(
        (column) =>
          column !== targetColumn &&
          !dataset.identifiers.includes(column)
      ).length
    : 0;

  // Exclude identifier columns from preview

  const previewColumns = dataset
    ? dataset.columns
        .map((column, index) => ({
          name: column,
          index,
        }))
        .filter(
          (column) =>
            !dataset.identifiers.includes(column.name)
        )
    : [];

  // ================= CONFIRM AND PREVIEW =================

  const handlePreview = () => {
    setError("");

    if (!dataset) {
      setError("Please upload a dataset first.");
      return;
    }

    if (!datasetName.trim()) {
      setError("Please enter a dataset name.");
      return;
    }

    if (!targetColumn) {
      setError("Please select a target column.");
      return;
    }

    if (!privacyConfirmed) {
      setError(
        "Please confirm the dataset privacy statement."
      );
      return;
    }

    if (featureCount === 0) {
      setError(
        "The dataset must contain at least one input feature."
      );
      return;
    }

    setCurrentStep(4);
  };

  // ================= FINAL CONFIRMATION =================

  const handleConfirmDataset = () => {
    if (
      !dataset ||
      !privacyConfirmed ||
      !targetColumn ||
      !datasetName.trim() ||
      featureCount === 0 ||
      currentStep !== 4
    ) {
      return;
    }

    const newDataset = {
      id: Date.now(),
      name: datasetName.trim(),
      type: dataset.fileType,
      records: dataset.records.toLocaleString(),
      features: featureCount,
      target: targetColumn,
      version: "v1.0",
      quality: "—",
      status: "Pending",
      project: "IHD Predictive Modelling Study",
    };

    try {
      // Temporarily store metadata for Dataset Library

      const savedDatasets = JSON.parse(
        sessionStorage.getItem("aayuUploadedDatasets") ||
          "[]"
      );

      sessionStorage.setItem(
        "aayuUploadedDatasets",
        JSON.stringify([...savedDatasets, newDataset])
      );

      router.push("/data-management/dataset");
    } catch {
      setError("Unable to save the dataset information.");
    }
  };

  // ================= CANCEL =================

  const handleCancel = () => {
    setCancelOpen(true);
  };

  // ================= PREVIEW VALIDATION =================

  const canPreview = Boolean(
    dataset &&
      datasetName.trim() &&
      targetColumn &&
      privacyConfirmed &&
      !isProcessing &&
      featureCount > 0
  );

  // ================= PAGE UI =================

  return (
    <div className="min-h-screen bg-[#F3F7FA] p-6 space-y-6">

      {/* ================= PAGE HEADING ================= */}

      <div>
        <h1 className="text-2xl font-semibold text-ink">
          Upload Healthcare Dataset
        </h1>

        <p className="mt-1 text-sm text-ink-muted">
          Follow the guided steps to upload, verify privacy,
          and map your prediction target.
        </p>
      </div>

      {/* ================= STEP INDICATOR ================= */}

      <div className="grid grid-cols-1 gap-3
        sm:grid-cols-2 lg:grid-cols-4">

        {steps.map((step, index) => {
          const number = index + 1;

          const completed = currentStep > number;

          const active = currentStep === number;

          return (
            <div
              key={step}
              aria-current={active ? "step" : undefined}
              className={`flex items-center gap-2
                rounded-lg border px-3 py-3
                text-xs font-medium ${
                  completed
                    ? "border-green-200 bg-success-soft text-on-success-soft"
                    : active
                    ? "border-primary bg-primary-soft text-on-primary-soft"
                    : "border-border-subtle bg-surface text-ink-muted"
                }`}
            >

              {completed ? (
                <CheckCircle2 size={16} />
              ) : (
                <span
                  className={`flex size-5 items-center
                    justify-center rounded-full ${
                      active
                        ? "bg-primary text-white"
                        : "bg-surface-secondary"
                    }`}
                >
                  {number}
                </span>
              )}

              {number}. {step}

            </div>
          );
        })}

      </div>

      {/* ================= ERROR MESSAGE ================= */}

      {error && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-lg
            border border-red-200 bg-error-soft
            p-4 text-on-error-soft"
        >

          <AlertCircle
            size={18}
            className="shrink-0"
          />

          <div className="flex-1">

            <p className="font-medium">
              Unable to continue
            </p>

            <p className="mt-1 text-xs">
              {error}
            </p>

          </div>

          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            onClick={() => setError("")}
            aria-label="Dismiss error"
          >
            ×
          </Button>

        </div>
      )}

      {/* ================= UPLOAD SUCCESS MESSAGE ================= */}

      {dataset && (
        <div
          role="status"
          className="flex items-center justify-between
            gap-4 rounded-lg border border-green-200
            bg-success-soft p-4 text-on-success-soft"
        >

          <div className="flex items-start gap-3">

            <CheckCircle2
              size={20}
              className="shrink-0"
            />

            <div className="text-xs">

              <p className="font-medium">

                {dataset.fileName} processed successfully
                ({dataset.fileSize} •{" "}
                {dataset.records.toLocaleString()} rows •{" "}
                {dataset.columns.length} columns)

              </p>

              <p className="mt-1">

                Automatic schema detection completed.{" "}
                {dataset.identifiers.length} identifier
                column(s) flagged for exclusion.

              </p>

            </div>

          </div>

          <Badge variant="success">
            100%
          </Badge>

        </div>
      )}

      {/* ================= DRAG AND DROP UPLOAD ================= */}

      {currentStep !== 4 && (
        <>

          <Card
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`items-center border-2
              border-dashed p-8 text-center ${
                isDragging
                  ? "border-primary bg-primary-soft"
                  : "border-border-subtle"
              }`}
          >

            {/* Hidden File Input */}

            <input
              ref={fileInputRef}
              type="file"
              accept=".csv,.xlsx"
              onChange={handleFileChange}
              disabled={isProcessing}
              className="hidden"
            />

            {/* Upload Icon */}

            {isProcessing ? (
              <Loader2
                size={30}
                className="animate-spin text-primary"
              />
            ) : (
              <CloudUpload
                size={30}
                className="text-primary"
              />
            )}

            <div>

              <p className="font-medium">

                {isProcessing
                  ? "Processing dataset..."
                  : "Drag and drop CSV or XLSX file here"}

              </p>

              <p className="mt-2 text-xs text-ink-muted">

                Maximum file size 50 MB • Anonymized
                research datasets only

              </p>

            </div>

            {/* Browse Files Button */}

            <Button
              type="button"
              variant="link"
              disabled={isProcessing}
              onClick={() => fileInputRef.current?.click()}
            >
              Browse files
            </Button>

          </Card>

          {/* ================= DATASET CONFIGURATION ================= */}

          <Card>

            <CardHeader>

              <CardTitle>
                Dataset Configuration &amp; Privacy Check
              </CardTitle>

            </CardHeader>

            <CardContent className="space-y-5">

              {/* Dataset Name and Target Column */}

              <div className="grid gap-4 md:grid-cols-2">

                {/* Dataset Name */}

                <div className="space-y-2">

                  <Label htmlFor="dataset-name">
                    Dataset Name
                  </Label>

                  <Input
                    id="dataset-name"
                    value={datasetName}
                    onChange={(e) =>
                      setDatasetName(e.target.value)
                    }
                    disabled={!dataset || isProcessing}
                    placeholder="Enter dataset name"
                  />

                </div>

                {/* Target Column */}

                <div className="space-y-2">

                  <Label htmlFor="target-column">
                    Target Column (Prediction Outcome)
                  </Label>

                  <Select
                    value={targetColumn}
                    onValueChange={setTargetColumn}
                    disabled={!dataset || isProcessing}
                  >

                    <SelectTrigger id="target-column">

                      <SelectValue
                        placeholder="Select target column"
                      />

                    </SelectTrigger>

                    <SelectContent>

                      {dataset?.columns
                        .filter(
                          (column) =>
                            !dataset.identifiers.includes(
                              column
                            )
                        )
                        .map((column) => (

                          <SelectItem
                            key={column}
                            value={column}
                          >
                            {column}
                          </SelectItem>

                        ))}

                    </SelectContent>

                  </Select>

                </div>

              </div>

              {/* ================= IDENTIFIER WARNING ================= */}

              {dataset && (
                <div
                  className={`flex items-start gap-3
                    rounded-lg border p-4 ${
                      dataset.identifiers.length > 0
                        ? "border-amber-200 bg-warning-soft text-on-warning-soft"
                        : "border-green-200 bg-success-soft text-on-success-soft"
                    }`}
                >

                  {dataset.identifiers.length > 0 ? (
                    <ShieldAlert
                      size={19}
                      className="shrink-0"
                    />
                  ) : (
                    <ShieldCheck
                      size={19}
                      className="shrink-0"
                    />
                  )}

                  <div className="text-xs">

                    <p className="font-semibold">

                      {dataset.identifiers.length > 0
                        ? `Identifier Column Detected: ${dataset.identifiers.join(
                            ", "
                          )}`
                        : "No Identifier Columns Detected"}

                    </p>

                    <p className="mt-1 leading-relaxed">

                      {dataset.identifiers.length > 0
                        ? "Potential identifier columns were detected by name and excluded from the feature count and preview. Backend training exclusions are not yet implemented."
                        : "No known identifier column names were detected. Please manually verify that the dataset contains no personally identifiable information."}

                    </p>

                  </div>

                </div>
              )}

              {/* ================= PRIVACY CHECKBOX ================= */}

              <Label
                htmlFor="privacy-confirmed"
                className="items-start gap-3
                  font-normal text-ink-secondary"
              >

                <input
                  id="privacy-confirmed"
                  type="checkbox"
                  checked={privacyConfirmed}
                  disabled={!dataset || isProcessing}
                  onChange={(e) =>
                    setPrivacyConfirmed(e.target.checked)
                  }
                  className="mt-0.5 size-4 shrink-0
                    accent-primary"
                />

                <span>

                  I confirm this dataset contains no
                  personally identifiable patient information
                  (names, national IDs, addresses, or
                  contact numbers).

                </span>

              </Label>

            </CardContent>

            {/* ================= CONFIGURATION FOOTER ================= */}

            <CardFooter className="flex-wrap justify-end gap-3">

              <Button
                type="button"
                variant="outline"
                onClick={handleCancel}
              >
                Cancel
              </Button>

              <Button
                type="button"
                onClick={handlePreview}
                disabled={!canPreview}
              >
                Confirm &amp; Preview Dataset
              </Button>

            </CardFooter>

          </Card>

        </>
      )}

      {/* ================= REVIEW AND CONFIRM ================= */}

      {currentStep === 4 && dataset && (

        <Card>

          <CardHeader>

            <CardTitle>
              Review &amp; Confirm Dataset
            </CardTitle>

            <CardDescription>

              Review your dataset information before adding
              it to the Dataset Library.

            </CardDescription>

          </CardHeader>

          <CardContent className="space-y-6">

            {/* ================= DATASET SUMMARY CARDS ================= */}

            <div className="grid grid-cols-2
              gap-4 lg:grid-cols-4">

              {[
                {
                  label: "Total Records",
                  value: dataset.records.toLocaleString(),
                },
                {
                  label: "Total Columns",
                  value: dataset.columns.length,
                },
                {
                  label: "Input Features",
                  value: featureCount,
                },
                {
                  label: "Excluded Identifiers",
                  value: dataset.identifiers.length,
                },
              ].map((item) => (

                <Card
                  key={item.label}
                  size="sm"
                  className="gap-2 bg-surface-secondary"
                >

                  <p className="text-xs text-ink-muted">
                    {item.label}
                  </p>

                  <p className="text-xl font-semibold">
                    {item.value}
                  </p>

                </Card>

              ))}

            </div>

            {/* ================= DATASET INFORMATION ================= */}

            <div className="grid gap-4 rounded-lg
              border border-border-subtle
              bg-surface-secondary p-4 md:grid-cols-2">

              {/* Dataset Name */}

              <div>

                <p className="text-xs text-ink-muted">
                  Dataset Name
                </p>

                <p className="mt-1 font-medium">
                  {datasetName}
                </p>

              </div>

              {/* Prediction Target */}

              <div>

                <p className="text-xs text-ink-muted">
                  Prediction Target
                </p>

                <p className="mt-1 font-mono text-primary">
                  {targetColumn}
                </p>

              </div>

              {/* File Type */}

              <div>

                <p className="text-xs text-ink-muted">
                  File Type
                </p>

                <Badge
                  variant="outline"
                  className="mt-1"
                >
                  {dataset.fileType}
                </Badge>

              </div>

              {/* Privacy Declaration */}

              <div>

                <p className="text-xs text-ink-muted">
                  Privacy Declaration
                </p>

                <Badge
                  variant="success"
                  className="mt-1"
                >

                  <CheckCircle2 />

                  User confirmed

                </Badge>

              </div>

            </div>

            {/* ================= DATASET PREVIEW TABLE ================= */}

            <div>

              <h3 className="font-semibold">
                Dataset Preview
              </h3>

              <p className="mb-4 mt-1 text-xs text-ink-muted">

                Showing the first{" "}
                {dataset.previewRows.length} records.
                Flagged identifier columns are hidden.

              </p>

              <div className="overflow-hidden rounded-lg
                border border-border-subtle">

                <Table>

                  {/* Table Header */}

                  <TableHeader>

                    <TableRow>

                      <TableHead>
                        #
                      </TableHead>

                      {previewColumns.map((column) => (

                        <TableHead
                          key={column.name}
                          className={`whitespace-nowrap ${
                            column.name === targetColumn
                              ? "bg-primary-soft text-on-primary-soft"
                              : ""
                          }`}
                        >

                          {column.name}

                          {column.name === targetColumn && (

                            <Badge
                              variant="ml"
                              className="ml-2"
                            >
                              Target
                            </Badge>

                          )}

                        </TableHead>

                      ))}

                    </TableRow>

                  </TableHeader>

                  {/* Table Body */}

                  <TableBody>

                    {dataset.previewRows.map(
                      (row, rowIndex) => (

                        <TableRow key={rowIndex}>

                          <TableCell className="text-ink-muted">

                            {rowIndex + 1}

                          </TableCell>

                          {previewColumns.map((column) => (

                            <TableCell
                              key={column.name}
                              className="whitespace-nowrap"
                            >

                              {String(
                                row[column.index] ?? "—"
                              )}

                            </TableCell>

                          ))}

                        </TableRow>

                      )
                    )}

                  </TableBody>

                </Table>

              </div>

            </div>

          </CardContent>

          {/* ================= REVIEW FOOTER ================= */}

          <CardFooter className="flex-wrap
            justify-between gap-3">

            {/* Back to Configuration Button */}

            <Button
              type="button"
              variant="outline"
              onClick={() => setCurrentStep(3)}
            >

              <ArrowLeft />

              Back to Configuration

            </Button>

            <div className="flex flex-wrap gap-3">

              {/* Cancel Button */}

              <Button
                type="button"
                variant="outline"
                onClick={handleCancel}
              >
                Cancel
              </Button>

              {/* Confirm and Add Dataset Button */}

              <Button
                type="button"
                onClick={handleConfirmDataset}
              >

                <CheckCircle2 />

                Confirm &amp; Add Dataset

              </Button>

            </div>

          </CardFooter>

        </Card>

      )}

      {/* ================= CANCEL CONFIRMATION DIALOG ================= */}

      <Dialog
        open={cancelOpen}
        onOpenChange={setCancelOpen}
      >

        <DialogContent>

          <DialogHeader>

            <DialogTitle>
              Cancel dataset upload?
            </DialogTitle>

            <DialogDescription>

              Your current upload and configuration will be
              discarded. No new dataset will be added to
              the library.

            </DialogDescription>

          </DialogHeader>

          <DialogFooter>

            <Button
              type="button"
              variant="outline"
              onClick={() => setCancelOpen(false)}
            >
              Continue editing
            </Button>

            <Button
              type="button"
              variant="destructive"
              onClick={() =>
                router.push("/data-management/dataset")
              }
            >
              Discard upload
            </Button>

          </DialogFooter>

        </DialogContent>

      </Dialog>

    </div>
  );
}