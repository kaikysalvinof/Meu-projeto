// src/components/cheats/AddCheatDialog.tsx

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { AddCheatForm } from './AddCheatForm';
import api from '@/services/api';

type FormValues = {
  title: string;
  description: string;
  content: string;
};

export function AddCheatDialog() {
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleFormSubmit = async (values: FormValues) => {
    setIsSubmitting(true);
    try {
      await api.post('/cheats', values);
      
      toast({
        title: 'Sucesso!',
        description: 'Seu novo cheat foi salvo.',
      });

      setIsOpen(false); // Fecha o modal após o sucesso
      // Aqui, futuramente, vamos chamar uma função para recarregar a lista de cheats.

    } catch (error) {
      toast({
        title: 'Erro ao salvar',
        description: 'Não foi possível salvar o cheat. Tente novamente.',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button>Adicionar novo cheat</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Adicionar Novo Cheat</DialogTitle>
        </DialogHeader>
        <div className="py-4">
          <AddCheatForm onSubmit={handleFormSubmit} isSubmitting={isSubmitting} />
        </div>
      </DialogContent>
    </Dialog>
  );
}