"use client";

import { useState } from "react";
import { login, getUserRole } from "@/lib/firebase";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardFooter } from "../ui/card";

export function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const user = await login(email, password);
      const role = await getUserRole(user.uid);

      if (role === 'admin' && email === 'adminmz5@grecoph.com') {
        router.push('/admin/dashboard');
      } else if (role === 'residente') {
        router.push('/resident/dashboard');
      } else {
        setError('No tienes un rol asignado.');
      }
    } catch (err: any) {
      setError('Credenciales incorrectas o usuario no existe.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-4 pt-6">
          <div className="grid gap-2">
            <Input
              id="email"
              placeholder="Correo"
              type="email"
              disabled={isLoading}
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />
            <Input
              id="password"
              placeholder="Contraseña"
              type="password"
              disabled={isLoading}
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
            />
          </div>
          {error && <p className="text-red-500 text-sm">{error}</p>}
        </CardContent>
        <CardFooter className="flex flex-col">
          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? "Cargando..." : "Iniciar sesión"}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
