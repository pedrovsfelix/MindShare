import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../../../components/ui/dialog";
import { Input } from "../../../components/ui/input";
import { Label } from "../../../components/ui/label";
import { Button } from "../../../components/ui/button";
import { useMutation } from "@apollo/client/react";
import { CREATE_USER } from "../../../lib/graphql/mutations/Members";
import { Crown, User as UserIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface InviteMemberProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreated?: () => void;
}

const ROLE_OPTIONS = [
  {
    value: "member",
    label: "Membro",
    description: "Pode ver e criar ideias",
    icon: UserIcon,
  },
  {
    value: "admin",
    label: "Admin",
    description: "Pode gerenciar as listas",
    icon: Crown,
  },
] as const;

type InviteRole = (typeof ROLE_OPTIONS)[number]["value"];

export function InviteMemberDialog({
  open,
  onOpenChange,
  onCreated,
}: InviteMemberProps) {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState<InviteRole>("member");

  const resetForm = () => {
    setName("");
    setEmail("");
    setRole("member");
  };

  const handleOpenChange = (isOpen: boolean) => {
    if (!isOpen) {
      resetForm();
    }
    onOpenChange(isOpen);
  };

  const [createUserMutation, { loading }] = useMutation(CREATE_USER, {
    onCompleted: () => {
      handleOpenChange(false);
      onCreated?.();
    },
  });

  const handleSubmit = async () => {
    await createUserMutation({
      variables: {
        data: {
          name,
          email,
          role,
        },
      },
    });
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Adicione um novo usuário</DialogTitle>
          <DialogDescription className="text-muted-foreground space-y-2">
            Informe o nome, e-mail e permissão
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="invite-name">Nome</Label>
            <Input
              id="invite-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Nome do usuário"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="invite-email">E-mail</Label>
            <Input
              id="invite-email"
              value={email}
              type="email"
              onChange={(e) => setEmail(e.target.value)}
              placeholder="email@exemplo.com"
            />
          </div>
          <div className="space-y-2">
            <Label>Permissão</Label>
            <div className="grid grid-cols-2 gap-3" role="radiogroup">
              {ROLE_OPTIONS.map((option) => {
                const Icon = option.icon;
                const isSelected = role === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    disabled={loading}
                    onClick={() => setRole(option.value)}
                    className={cn(
                      "flex flex-col items-start gap-1 rounded-lg border p-3 text-left transition-colors",
                      isSelected
                        ? "border-primary bg-primary/5 ring-1 ring-primary"
                        : "border-input hover:bg-accent/50",
                    )}
                  >
                    <div className="flex items-center gap-2 font-medium text-sm">
                      <Icon className="h-4 w-4 text-primary" />
                      <span>{option.label}</span>
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {option.description}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => handleOpenChange(false)}>
            Cancelar
          </Button>
          <Button onClick={handleSubmit} disabled={loading}>
            Salvar
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
