import LoginForm from '@/features/auth/components/LoginForm';

function LoginPage() {
    return (
        <main className="flex min-h-screen items-center justify-center bg-muted/30 p-6">
            <LoginForm />
        </main>
    );
}

export default LoginPage;