import { requireAuth } from '@/lib/dal';
import { WorkspaceShell } from '@/components/workspace/WorkspaceShell';

export default async function WorkspaceLayout({ children }: { children: React.ReactNode }) {
  await requireAuth();
  return <WorkspaceShell>{children}</WorkspaceShell>;
}
