"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import {
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlayBackdrop,
  ModalTitle,
} from "@/components/ui/Modal";

interface CreateProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (name: string) => void;
}

export function CreateProjectModal({
  isOpen,
  onClose,
  onCreate,
}: CreateProjectModalProps) {
  const [name, setName] = useState("");

  const handleSubmit = () => {
    const trimmed = name.trim();
    if (trimmed) {
      onCreate(trimmed);
      setName("");
      onClose();
    }
  };

  return (
    <ModalOverlayBackdrop
      isOpen={isOpen}
      onOpenChange={(open) => !open && onClose()}
      isDismissable
    >
      <ModalContent className="max-w-134 mx-auto" modalClassName="max-w-134">
        <ModalHeader>
          <ModalTitle className="text-2xl text-title-50">
            Create new project
          </ModalTitle>
        </ModalHeader>
        <ModalBody>
          <div className="space-y-4 pt-2">
            <Input
              autoFocus
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter project name"
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleSubmit();
                }
              }}
            />
          </div>
        </ModalBody>
        <ModalFooter className="gap-4">
          <Button appearance="outline" onClick={onClose} className="h-11">
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            className="bg-gray-800 hover:bg-gray-950 h-11"
            disabled={!name.trim()}
          >
            Create Project
          </Button>
        </ModalFooter>
      </ModalContent>
    </ModalOverlayBackdrop>
  );
}
