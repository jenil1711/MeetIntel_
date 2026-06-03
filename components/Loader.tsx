import Image from 'next/image';
import { cn } from '@/lib/utils';

const Loader = ({ compact = false }: { compact?: boolean }) => {
  return (
    <div
      className={cn('flex-center w-full', compact ? 'h-32 py-8' : 'h-screen')}
    >
      <Image
        src="/icons/loading-circle.svg"
        alt="Loading..."
        width={50}
        height={50}
      />
    </div>
  );
};

export default Loader;
