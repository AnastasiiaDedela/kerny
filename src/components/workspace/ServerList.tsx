'use client';

import { useServerList } from '@/api/servers';
import { ServerTable, type ServerRow } from '@/components/workspace/ServerTable';
import { WorkspaceNotice } from '@/components/workspace/WorkspaceNotice';

export function ServerList() {
  const { servers, isPending, isError } = useServerList();

  if (isPending) {
    return <WorkspaceNotice title="Loading servers" description="Fetching your servers." />;
  }

  if (isError) {
    return (
      <WorkspaceNotice
        title="Couldn't load servers"
        description="Refresh the page to try again."
      />
    );
  }

  const rows: ServerRow[] = servers
    .filter((server) => server.status !== 'deleted')
    .map((server) => ({
      id: server.id,
      name: server.name,
      os: server.os.name,
      ip: server.primaryIp ?? '—',
      region: server.region.city,
      status: server.status,
    }));

  if (rows.length === 0) {
    return (
      <WorkspaceNotice
        title="No servers yet"
        description="Create your first cloud server to see it here."
      />
    );
  }

  return <ServerTable data={rows} />;
}
