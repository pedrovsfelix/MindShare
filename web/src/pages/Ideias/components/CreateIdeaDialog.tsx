import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"

interface CreateIdeaDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSucess?: () => void
}

export function CreateIdeaDialog({ open, onOpenChange, onSucess }: CreateIdeaDialogProps) {
  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
    >
      <DialogContent>
        <DialogHeader className="space-y-2">
          <DialogTitle className="text-2xl font-bold leading-light">
            Compartilhe sua ideia
          </DialogTitle>

          <DialogDescription className="text-sm text-muted-foreground">
            Adicione uma nova ideia para o seu time
          </DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  )
}
