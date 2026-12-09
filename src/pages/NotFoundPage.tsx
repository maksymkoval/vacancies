import { Link } from 'react-router';
import { StatusMessage } from '../shared/ui/StatusMessage';

export const NotFoundPage = () => (
  <StatusMessage
    title="Сторінку не знайдено"
    action={
      <Link to="/" className="text-link font-semibold hover:underline">
        До списку вакансій
      </Link>
    }
  />
);
