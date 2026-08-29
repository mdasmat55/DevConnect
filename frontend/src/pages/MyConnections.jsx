import { useCallback, useEffect, useState } from 'react';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';
import { getTokenPayload } from '../utils/auth';
import { Users } from 'lucide-react';
import { Card, EmptyState, PageHeader } from '../components/ui';

export const MyConnections = () => {
  const [connections, setConnections] = useState([]);
  const navigate = useNavigate();

  const loggedInUser = getTokenPayload();

  const fetchConnections = useCallback(async () => {
    try {
      const response = await api.get('/connections/my-connections');

      setConnections(response.data.connections);
    } catch (error) {
      console.log(error.response?.data);
    }
  }, []);

  useEffect(() => {
    fetchConnections();
  }, [fetchConnections]);

  return (
    <div>
      <PageHeader
        eyebrow="Network"
        title="My Connections"
        description="People you are connected with across DevConnect."
      />

      {connections.length === 0 ? (
        <EmptyState
          icon={Users}
          title="No connections yet"
          description="Accepted developer connections will show up here."
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {connections.map((connection) => {
            const otherUser =
              connection.sender._id === loggedInUser?.userId
                ? connection.receiver
                : connection.sender;

            return (
              <Card
                key={connection._id}
                onClick={() => navigate(`/profile/${otherUser._id}`)}
                className="transition hover:border-[#0a66c2]/20 hover:shadow-[0_8px_20px_rgba(0,0,0,.065)] cursor-pointer p-5"
              >
                <div className="flex items-center gap-3">
                  <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[linear-gradient(135deg,#0a66c2_0%,#833ab4_58%,#f77737_100%)] font-extrabold text-white">
                    {otherUser.username?.slice(0, 1).toUpperCase()}
                  </div>
                  <div>
                    <h3 className="font-extrabold text-white">{otherUser.username}</h3>

                    <p className="text-sm text-slate-500">{otherUser.email}</p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
};
