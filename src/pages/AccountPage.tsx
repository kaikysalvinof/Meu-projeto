// src/pages/AccountPage.tsx

import { useSelector } from 'react-redux';
import { RootState } from '@/store';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { User, Shield, Calendar, Key, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { logout } from '@/store/slices/authSlice';
import logo from "@/assets/znx-logo.png";

// Dados mocados (simulados) para a lista de cheats.
// Futuramente, isso virá de uma chamada de API.
const userCheats = [
  { id: 1, name: 'Zenix FiveM - Mensal', expiration: '2025-11-08T23:59:59Z', status: 'active' },
  { id: 2, name: 'Zenix Spoofer - Vitalício', expiration: null, status: 'active' },
  { id: 3, name: 'Zenix CS2 - Semanal', expiration: '2024-10-15T18:00:00Z', status: 'expired' },
];

const getStatusVariant = (status: string) => {
  switch (status) {
    case 'active':
      return 'default';
    case 'expired':
      return 'destructive';
    default:
      return 'secondary';
  }
};

const formatDate = (dateString: string | null) => {
  if (!dateString) return 'Vitalício';
  return new Date(dateString).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });
};

const AccountPage = () => {
  const { user } = useSelector((state: RootState) => state.auth);
  const navigate = useNavigate();
  const dispatch = useDispatch();


  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-background text-foreground p-4 sm:p-6 md:p-8">
      {/* Header */}
      <header className="flex justify-between items-center mb-8">
        <a href="/" className="flex items-center gap-3 text-foreground no-underline">
          <img src={logo} alt="Zenix Project" className="w-7 h-7" />
          <span className="font-medium text-xl">Zenix Project</span>
        </a>
        <Button onClick={() => navigate('/')} variant="outline">Voltar ao Início</Button>
      </header>

      <main className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Coluna do Perfil */}
        <aside className="lg:col-span-1 space-y-8">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <User className="w-6 h-6" />
                Meu Perfil
              </CardTitle>
              <CardDescription>Suas informações de conta.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Nome de usuário:</span>
                <span className="font-medium">{user?.name}</span>
              </div>
              <Separator />
              <div className="flex justify-between">
                <span className="text-muted-foreground">Email:</span>
                <span className="font-medium">{user?.email}</span>
              </div>
            </CardContent>
          </Card>

          <Button onClick={handleLogout} variant="destructive" className="w-full">
            <LogOut className="w-4 h-4 mr-2" />
            Sair da Conta
          </Button>
        </aside>

        {/* Coluna de Cheats */}
        <div className="lg:col-span-2">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <Shield className="w-6 h-6" />
                Minhas Licenças
              </CardTitle>
              <CardDescription>Gerencie suas licenças e veja as datas de expiração.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {userCheats.length > 0 ? (
                  userCheats.map((cheat) => (
                    <div key={cheat.id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-lg border border-border bg-black/30">
                      <div>
                        <h3 className="font-semibold text-base flex items-center gap-2">
                          {cheat.name}
                          <Badge variant={getStatusVariant(cheat.status)} className="capitalize">
                            {cheat.status === 'active' ? 'Ativo' : 'Expirado'}
                          </Badge>
                        </h3>
                        <p className="text-xs text-muted-foreground flex items-center gap-2 mt-1">
                          <Calendar className="w-3 h-3" />
                          Expira em: {formatDate(cheat.expiration)}
                        </p>
                      </div>
                      <Button size="sm">
                        <Key className="w-4 h-4 mr-2" />
                        Ver Chave
                      </Button>
                    </div>
                  ))
                ) : (
                  <p className="text-center text-muted-foreground py-8">Você ainda não possui nenhuma licença ativa.</p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default AccountPage;