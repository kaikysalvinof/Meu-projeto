// src/components/cheats/AddCheatForm.tsx

import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';

// Schema de validação para o formulário de cheat
const formSchema = z.object({
  title: z.string().min(3, { message: 'O título deve ter no mínimo 3 caracteres.' }),
  description: z.string().min(10, { message: 'A descrição deve ter no mínimo 10 caracteres.' }),
  content: z.string().min(20, { message: 'O conteúdo deve ter no mínimo 20 caracteres.' }),
});

type FormValues = z.infer<typeof formSchema>;

interface AddCheatFormProps {
  onSubmit: (values: FormValues) => void;
  isSubmitting: boolean;
}

export function AddCheatForm({ onSubmit, isSubmitting }: AddCheatFormProps) {
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: '',
      description: '',
      content: '',
    },
  });

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Título</FormLabel>
              <FormControl>
                <Input placeholder="Ex: Comando para listar arquivos" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Descrição</FormLabel>
              <FormControl>
                <Input placeholder="Uma breve descrição do que o cheat faz" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="content"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Conteúdo / Código</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Cole aqui o snippet de código ou o conteúdo do cheat"
                  className="min-h-[150px]"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? 'Salvando...' : 'Salvar Cheat'}
        </Button>
      </form>
    </Form>
  );
}