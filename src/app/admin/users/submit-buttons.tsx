"use client";

import { useFormStatus } from "react-dom";
import { Loader2, LogOut, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CreateUserSubmit() {
  const { pending } = useFormStatus();
  return (
    <Button
      type="submit"
      variant="brand"
      disabled={pending}
      aria-busy={pending}
      className="h-9 min-w-[110px]"
    >
      {pending ? (
        <Loader2 className="h-4 w-4 animate-spin" aria-label="Creating" />
      ) : (
        <>
          <UserPlus className="mr-1 h-4 w-4" />
          Create
        </>
      )}
    </Button>
  );
}

export function RevokeSessionsSubmit() {
  const { pending } = useFormStatus();
  return (
    <Button
      type="submit"
      size="sm"
      variant="ghost"
      disabled={pending}
      aria-busy={pending}
      className="text-xs"
    >
      {pending ? (
        <Loader2 className="h-4 w-4 animate-spin" aria-label="Revoking" />
      ) : (
        <>
          <LogOut className="mr-1 h-4 w-4" />
          Sign out
        </>
      )}
    </Button>
  );
}

