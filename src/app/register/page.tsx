import { RegisterForm } from '@/components/app/register-form';

export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[350px]">
        <h1 className="text-2xl font-semibold tracking-tight font-headline text-center">
          Registro de Residente
        </h1>
        <RegisterForm />
      </div>
    </div>
  );
}