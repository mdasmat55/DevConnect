import { Link } from 'react-router-dom';
import { Button, EmptyState } from '../components/ui';

export const NotFound = () => {
  return (
    <EmptyState
      title="Page not found"
      description="This route does not exist or may have moved."
      action={
        <Link to="/">
          <Button>Back to feed</Button>
        </Link>
      }
    />
  );
};
