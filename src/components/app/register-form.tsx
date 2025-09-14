"use client";

import { useState } from 'react';
import { register } from '@/lib/firebase';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardFooter } from '../ui/card';

export function RegisterForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess(false);
    setIsLoading(true);
    try {
      await register(email, password, "residente");
      setSuccess(true);
      setEmail('');
      setPassword('');
    } catch (err: any) {
      if (err.message.includes("Password must contain an upper case character")) {
        setError("La contraseña debe tener al menos una letra mayúscula.");
      } else if (err.message.includes("auth/email-already-in-use")) {
        setError("Este correo ya está registrado. Por favor inicia sesión.");
      } else {
        setError("Error al registrar usuario: " + err.message);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      {!success ? (
        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-4 pt-6">
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                placeholder="tu@email.com"
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="password">Contraseña</Label>
              <Input
                id="password"
                placeholder="••••••••"
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
              />
            </div>
            {error && <p className="text-red-500 text-sm">{error}</p>}
          </CardContent>
          <CardFooter className="flex flex-col">
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? "Cargando..." : "Registrarse como Residente"}
            </Button>
          </CardFooter>
        </form>
      ) : (
        <CardContent className="space-y-4 pt-6 text-center">
          <p className="text-green-600 font-semibold">
            ¡Registro exitoso! Ya puedes iniciar sesión.
          </p>
          <Button className="w-full mt-4" onClick={() => router.push('/login')}>
            Ir a Iniciar Sesión
          </Button>
        </CardContent>
      )}
    </Card>
  );
}