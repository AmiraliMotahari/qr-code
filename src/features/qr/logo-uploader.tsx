"use client";

import { useCallback, useMemo } from "react";
import { useDropzone } from "react-dropzone";
import { Upload, ImageIcon, Trash2 } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

type LogoUploaderProps = {
  title?: string;
  description?: string;
  className?: string;
  value?: string;
  onChange: (value: string) => void;
  onRemove?: () => void;
  maxSizeMB?: number;
};

export function LogoUploader({
  title,
  description,
  className,
  value,
  onChange,
  onRemove,
  maxSizeMB = 5,
}: LogoUploaderProps) {
  const maxSize = useMemo(() => maxSizeMB * 1024 * 1024, [maxSizeMB]);

  const onDrop = useCallback(
    async (acceptedFiles: File[]) => {
      const file = acceptedFiles[0];

      if (!file) return;

      const reader = new FileReader();

      reader.onload = () => {
        onChange(String(reader.result));
      };

      reader.readAsDataURL(file);
    },
    [onChange],
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    multiple: false,
    accept: {
      "image/png": [],
      "image/jpeg": [],
      "image/webp": [],
      "image/svg+xml": [],
    },
    maxSize,
    onDrop,
  });

  return (
    <Card className={className}>
      {title || description ? (
        <CardHeader>
          {title ? <CardTitle>{title}</CardTitle> : null}
          {description ? (
            <CardDescription>{description}</CardDescription>
          ) : null}
        </CardHeader>
      ) : null}
      <CardContent className="pt-6">
        <div
          {...getRootProps()}
          className={`
            flex min-h-45
            cursor-pointer
            flex-col
            items-center
            justify-center
            rounded-xl
            border-2
            border-dashed
            transition-colors
            ${
              isDragActive
                ? "border-primary bg-primary/5"
                : "border-muted-foreground/25"
            }
          `}
        >
          <input {...getInputProps()} />

          {value ? (
            <div className="flex flex-col items-center gap-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={value}
                alt="Logo"
                className="h-24 w-24 object-contain"
              />

              <p className="text-sm text-muted-foreground">
                Drop another image to replace
              </p>
            </div>
          ) : (
            <>
              <Upload className="mb-3 h-8 w-8 text-muted-foreground" />

              <p className="font-medium">Upload a logo</p>

              <p className="mt-1 text-sm text-muted-foreground">
                Drag & drop or click to browse
              </p>

              <p className="mt-2 text-xs text-muted-foreground">
                PNG, JPG, SVG, WEBP • Max {maxSizeMB}MB
              </p>
            </>
          )}
        </div>
      </CardContent>

      {value && (
        <CardFooter className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm">
            <ImageIcon className="h-4 w-4" />
            Logo ready
          </div>

          <Button
            size="sm"
            variant="destructive"
            onClick={() => {
              onChange("");
              onRemove?.();
            }}
          >
            <Trash2 className="mr-2 h-4 w-4" />
            Remove
          </Button>
        </CardFooter>
      )}
    </Card>
  );
}
