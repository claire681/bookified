"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Upload, Image as ImageIcon, X } from "lucide-react";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import LoadingOverlay from "@/components/LoadingOverlay";
import { cn } from "@/lib/utils";
import {
  MAX_FILE_SIZE,
  ACCEPTED_PDF_TYPES,
  voiceOptions,
  voiceCategories,
} from "@/lib/constants";

const formSchema = z.object({
  bookPdf: z
    .custom<File>((val) => val instanceof File, "Book PDF is required")
    .refine((file) => file.size <= MAX_FILE_SIZE, "Max file size is 50MB")
    .refine(
      (file) => ACCEPTED_PDF_TYPES.includes(file.type),
      ".pdf files only"
    ),
  coverImage: z
    .custom<File>((val) => val instanceof File)
    .optional()
    .nullable(),
  title: z.string().min(1, "Title is required"),
  author: z.string().min(1, "Author name is required"),
  voice: z.string().min(1, "Please choose a voice"),
});

type FormValues = z.infer<typeof formSchema>;

const UploadForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      author: "",
      voice: "rachel",
    },
  });

  const onSubmit = async (values: FormValues) => {
    setIsSubmitting(true);
    console.log(values);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 3000));
    setIsSubmitting(false);
  };

  return (
    <>
      {isSubmitting && <LoadingOverlay />}
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="space-y-8"
        >
          {/* PDF Upload */}
          <FormField
            control={form.control}
            name="bookPdf"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="form-label">Book PDF File</FormLabel>
                <FormControl>
                  <div className="relative">
                    {field.value ? (
                      <div className="upload-dropzone upload-dropzone-uploaded">
                        <div className="flex items-center gap-2 px-4 py-2 bg-white/50 rounded-lg">
                          <span className="text-[#663820] font-medium truncate max-w-[200px]">
                            {field.value.name}
                          </span>
                          <button
                            type="button"
                            onClick={() => field.onChange(null)}
                            className="upload-dropzone-remove"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="relative">
                        <input
                          type="file"
                          accept=".pdf"
                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) field.onChange(file);
                          }}
                        />
                        <div className="upload-dropzone border-dashed border-2 border-gray-300">
                          <Upload className="upload-dropzone-icon" />
                          <p className="upload-dropzone-text">Click to upload PDF</p>
                          <p className="upload-dropzone-hint">PDF file (max 50MB)</p>
                        </div>
                      </div>
                    )}
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Cover Image Upload */}
          <FormField
            control={form.control}
            name="coverImage"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="form-label">Cover Image (Optional)</FormLabel>
                <FormControl>
                  <div className="relative">
                    {field.value ? (
                      <div className="upload-dropzone upload-dropzone-uploaded">
                        <div className="flex items-center gap-2 px-4 py-2 bg-white/50 rounded-lg">
                          <span className="text-[#663820] font-medium truncate max-w-[200px]">
                            {field.value.name}
                          </span>
                          <button
                            type="button"
                            onClick={() => field.onChange(null)}
                            className="upload-dropzone-remove"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="relative">
                        <input
                          type="file"
                          accept="image/*"
                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) field.onChange(file);
                          }}
                        />
                        <div className="upload-dropzone border-dashed border-2 border-gray-300">
                          <ImageIcon className="upload-dropzone-icon" />
                          <p className="upload-dropzone-text">Click to upload cover image</p>
                          <p className="upload-dropzone-hint">Leave empty to auto-generate from PDF</p>
                        </div>
                      </div>
                    )}
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Title Input */}
          <FormField
            control={form.control}
            name="title"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="form-label">Title</FormLabel>
                <FormControl>
                  <Input
                    placeholder="ex: Rich Dad Poor Dad"
                    className="form-input"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Author Input */}
          <FormField
            control={form.control}
            name="author"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="form-label">Author Name</FormLabel>
                <FormControl>
                  <Input
                    placeholder="ex: Robert Kiyosaki"
                    className="form-input"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Voice Selector */}
          <FormField
            control={form.control}
            name="voice"
            render={({ field }) => (
              <FormItem className="space-y-4">
                <FormLabel className="form-label">Choose Assistant Voice</FormLabel>
                <FormControl>
                  <RadioGroup
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                    className="space-y-6"
                  >
                    {/* Male Voices */}
                    <div className="space-y-3">
                      <h4 className="text-sm font-medium text-gray-500">Male Voices</h4>
                      <div className="voice-selector-options">
                        {voiceCategories.male.map((voiceKey) => {
                          const voice = voiceOptions[voiceKey as keyof typeof voiceOptions];
                          const isSelected = field.value === voiceKey;
                          return (
                            <FormItem key={voiceKey} className="flex-1 space-y-0">
                              <FormControl>
                                <RadioGroupItem
                                  value={voiceKey}
                                  id={voiceKey}
                                  className="sr-only"
                                />
                              </FormControl>
                              <FormLabel
                                htmlFor={voiceKey}
                                className={cn(
                                  "voice-selector-option flex-col items-start gap-1 p-4 h-auto cursor-pointer",
                                  isSelected ? "voice-selector-option-selected" : "voice-selector-option-default"
                                )}
                              >
                                <div className="flex items-center gap-2">
                                  <div className={cn(
                                    "w-4 h-4 rounded-full border flex items-center justify-center",
                                    isSelected ? "border-[var(--accent-warm)]" : "border-gray-300"
                                  )}>
                                    {isSelected && <div className="w-2 h-2 rounded-full bg-[var(--accent-warm)]" />}
                                  </div>
                                  <span className="font-bold text-[#212a3b]">{voice.name}</span>
                                </div>
                                <p className="text-xs text-[#3d485e] leading-relaxed">
                                  {voice.description}
                                </p>
                              </FormLabel>
                            </FormItem>
                          );
                        })}
                      </div>
                    </div>

                    {/* Female Voices */}
                    <div className="space-y-3">
                      <h4 className="text-sm font-medium text-gray-500">Female Voices</h4>
                      <div className="voice-selector-options">
                        {voiceCategories.female.map((voiceKey) => {
                          const voice = voiceOptions[voiceKey as keyof typeof voiceOptions];
                          const isSelected = field.value === voiceKey;
                          return (
                            <FormItem key={voiceKey} className="flex-1 space-y-0">
                              <FormControl>
                                <RadioGroupItem
                                  value={voiceKey}
                                  id={voiceKey}
                                  className="sr-only"
                                />
                              </FormControl>
                              <FormLabel
                                htmlFor={voiceKey}
                                className={cn(
                                  "voice-selector-option flex-col items-start gap-1 p-4 h-auto cursor-pointer",
                                  isSelected ? "voice-selector-option-selected" : "voice-selector-option-default"
                                )}
                              >
                                <div className="flex items-center gap-2">
                                  <div className={cn(
                                    "w-4 h-4 rounded-full border flex items-center justify-center",
                                    isSelected ? "border-[var(--accent-warm)]" : "border-gray-300"
                                  )}>
                                    {isSelected && <div className="w-2 h-2 rounded-full bg-[var(--accent-warm)]" />}
                                  </div>
                                  <span className="font-bold text-[#212a3b]">{voice.name}</span>
                                </div>
                                <p className="text-xs text-[#3d485e] leading-relaxed">
                                  {voice.description}
                                </p>
                              </FormLabel>
                            </FormItem>
                          );
                        })}
                      </div>
                    </div>
                  </RadioGroup>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button type="submit" className="form-btn mt-10">
            Begin Synthesis
          </Button>
        </form>
      </Form>
    </>
  );
};

export default UploadForm;
