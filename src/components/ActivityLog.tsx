import React from 'react';
import { LogEntry } from '../types';
import { Clock, User, Activity } from 'lucide-react';

interface ActivityLogProps {
  logs: LogEntry[];
}

export const ActivityLog: React.FC<ActivityLogProps> = ({ logs }) => {
  return (
    <div className="flex flex-col h-full p-8">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-infra-primary">Aktivitetslogg</h2>
        <p className="text-infra-muted text-sm mt-1">Spåra alla ändringar och åtgärder i systemet.</p>
      </div>

      <div className="flex-1 overflow-hidden card flex flex-col">
        <div className="overflow-auto flex-1">
          <table className="w-full text-left border-collapse">
            <thead className="sticky top-0 bg-white z-10">
              <tr>
                <th className="col-header">TIDPUNKT</th>
                <th className="col-header">ANVÄNDARE</th>
                <th className="col-header">ÅTGÄRD</th>
                <th className="col-header">ENHET</th>
                <th className="col-header">DETALJER</th>
              </tr>
            </thead>
            <tbody>
              {logs.length > 0 ? (
                logs.map((log) => (
                  <tr key={log.id} className="data-row">
                    <td className="py-4 px-5 text-sm font-mono text-infra-muted">
                      <div className="flex items-center gap-2">
                        <Clock size={14} />
                        {new Date(log.timestamp).toLocaleString('sv-SE', {
                          year: 'numeric',
                          month: '2-digit',
                          day: '2-digit',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </div>
                    </td>
                    <td className="py-4 px-5 text-sm font-bold">
                      <div className="flex items-center gap-2">
                        <User size={14} className="text-infra-muted" />
                        {log.user}
                      </div>
                    </td>
                    <td className="py-4 px-5">
                      <span className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider ${
                        log.action.includes('Avvecklad') ? 'bg-red-100 text-red-700' :
                        log.action.includes('Underhåll') ? 'bg-orange-100 text-orange-700' :
                        log.action.includes('Återaktiverad') ? 'bg-green-100 text-green-700' :
                        'bg-blue-100 text-blue-700'
                      }`}>
                        {log.action}
                      </span>
                    </td>
                    <td className="py-4 px-5 text-sm font-bold">
                      {log.assetName}
                    </td>
                    <td className="py-4 px-5 text-sm text-infra-muted italic">
                      {log.details || '-'}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="py-20 text-center text-infra-muted italic">
                    Ingen aktivitet har loggats ännu.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
