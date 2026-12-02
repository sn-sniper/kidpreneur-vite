import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

interface NotFoundProps {
  title: string;
  message: string;
  backTo: string;
  backLabel: string;
}

export function NotFound({ title, message, backTo, backLabel }: NotFoundProps) {
  return (
    <div className="min-h-[70vh] bg-kidpreneur-offwhite flex items-center justify-center px-4 py-20">
      <div className="max-w-2xl text-center flex flex-col items-center">
        <h2 className="text-3xl font-display font-bold text-kidpreneur-slate mb-4">{title}</h2>
        <p className="text-gray-600 mb-8">{message}</p>
        <Link
          to={backTo}
          className="btn-sun text-base"
        >
          <ArrowLeft className="w-4 h-4" />
          {backLabel}
        </Link>
      </div>
    </div>
  );
}

export function NotFoundPage() {
  return (
    <NotFound
      title="Page Not Found"
      message="The page you are looking for doesn't exist or may have been moved."
      backTo="/"
      backLabel="Back to Home"
    />
  );
}
