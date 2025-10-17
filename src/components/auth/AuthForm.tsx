// src/components/auth/AuthForm.tsx

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { DialogClose } from "@/components/ui/dialog";
import { X } from 'lucide-react';
import api from '@/services/api';
import { useDispatch } from 'react-redux';
import { setCredentials } from '@/store/slices/authSlice';

import logo from "@/assets/znx-logo.png";

const loginSchema = z.object({
  email: z.string().email({ message: 'Por favor, insira um e-mail válido.' }),
  password: z
    .string()
    .min(6, { message: 'A senha deve ter no mínimo 6 caracteres.' }),
});

const registerSchema = loginSchema.extend({
  name: z.string().min(2, { message: 'O nome é obrigatório.' }),
});

type FormValues = z.infer<typeof registerSchema>;

interface AuthFormProps {
  onSuccess: () => void;
}

export function AuthForm({ onSuccess }: AuthFormProps) {
  const dispatch = useDispatch();
  const [isLogin, setIsLogin] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const schema = isLogin ? loginSchema : registerSchema;

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: '', email: '', password: '' },
  });

  useEffect(() => {
    // Apenas reseta os erros e valores ao trocar de aba
    form.reset();
  }, [isLogin, form]);
  
  const onSubmit = async (values: FormValues) => {
    setIsLoading(true);
    const endpoint = isLogin ? '/users/login' : '/users/register';
    const dataToSend = isLogin
        ? { email: values.email, password: values.password }
        : { name: values.name, email: values.email, password: values.password };

    try {
      const { data } = await api.post(endpoint, dataToSend);
      
      dispatch(
        setCredentials({
          token: data.token,
          user: { id: data._id, name: data.name, email: data.email },
        }),
      );

      toast({
        title: 'Sucesso!',
        description: isLogin ? `Bem-vindo de volta, ${data.name}!` : 'Sua conta foi criada com sucesso.',
      });

      onSuccess();

    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Ocorreu um erro desconhecido.';
      toast({
        title: 'Erro',
        description: errorMessage,
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      className="relative w-full max-w-xs md:max-w-sm mx-auto rounded-2xl overflow-hidden bg-black/60 border border-white/10 shadow-2xl shadow-primary/20"
    >
      <div className="relative z-10 space-y-6 p-8">
        <DialogClose className="absolute right-4 top-4 rounded-sm opacity-70 text-neutral-400 ring-offset-background transition-opacity hover:opacity-100 hover:text-white focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none">
          <X className="h-4 w-4" />
          <span className="sr-only">Close</span>
        </DialogClose>

        <div className="flex flex-col items-center pt-4 text-center">
          <img src={logo} alt="Zenix Project" className="w-12 h-12 mb-3 filter drop-shadow-[0_0_12px_hsl(var(--primary-glow))]" />
          <h1 className="text-2xl font-display font-black text-white">
            Painel <span className="text-primary">Zenix</span>
          </h1>
        </div>

        <div className="relative flex justify-center border-b border-neutral-800">
          <div className="absolute bottom-0 left-0 h-0.5 rounded-full bg-primary transition-all duration-300"
            style={{
              width: '50%',
              transform: isLogin ? 'translateX(0%)' : 'translateX(100%)'
            }}
          />
          <button
            onClick={() => setIsLogin(true)}
            className={`flex-1 py-2 text-sm font-bold transition-colors relative ${ isLogin ? 'text-white' : 'text-neutral-400 hover:text-neutral-200' }`}
          >
            Login
          </button>
          <button
            onClick={() => setIsLogin(false)}
            className={`flex-1 py-2 text-sm font-bold transition-colors relative ${ !isLogin ? 'text-white' : 'text-neutral-400 hover:text-neutral-200' }`}
          >
            Register
          </button>
        </div>

        <div className="animate-in fade-in duration-300">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className={isLogin ? "space-y-4" : "space-y-3"}>
              {!isLogin && (
                <FormField
                  control={form.control} name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-neutral-400 px-4 text-xs font-medium">Nome</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Seu nome de usuário" {...field}
                          className="h-12 bg-black/30 text-white placeholder:text-neutral-500 rounded-full border border-neutral-800 transition-colors focus-visible:ring-offset-0 focus-visible:ring-2 focus-visible:ring-primary/50 focus:border-primary"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              )}
              <FormField
                control={form.control} name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-neutral-400 px-4 text-xs font-medium">Email</FormLabel>
                    <FormControl>
                      <Input
                        type="email" placeholder="seuemail@exemplo.com" {...field}
                        className="h-12 bg-black/30 text-white placeholder:text-neutral-500 rounded-full border border-neutral-800 transition-colors focus-visible:ring-offset-0 focus-visible:ring-2 focus-visible:ring-primary/50 focus:border-primary"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control} name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-neutral-400 px-4 text-xs font-medium">Senha</FormLabel>
                    <FormControl>
                      <Input
                        type="password" placeholder="••••••••••••" {...field}
                        className="h-12 bg-black/30 text-white placeholder:text-neutral-500 rounded-full border border-neutral-800 transition-colors focus-visible:ring-offset-0 focus-visible:ring-2 focus-visible:ring-primary/50 focus:border-primary"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {isLogin && (
                <div className="flex justify-end pr-2 pt-1">
                  <Button type="button" variant="link" className="text-xs h-auto p-0 text-neutral-400 hover:text-white">
                    Esqueceu sua senha?
                  </Button>
                </div>
              )}

              <Button
                type="submit"
                className="w-full h-12 text-sm font-bold bg-gradient-to-r from-primary to-fuchsia-600 text-white shadow-glow hover:shadow-glow-hover rounded-full transition-all duration-300 transform hover:scale-[1.03] uppercase tracking-wider !mt-6"
                disabled={isLoading}
              >
                {isLoading ? 'Aguarde...' : isLogin ? 'Acessar Painel' : 'Criar Conta'}
              </Button>
            </form>
          </Form>
        </div>

        <div className="text-center pt-2">
          <p className="text-xs text-neutral-500">Seus dados estão protegidos.</p>
        </div>
      </div>
    </div>
  );
}