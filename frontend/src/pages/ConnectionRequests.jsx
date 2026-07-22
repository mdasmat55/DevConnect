import { useCallback, useEffect, useState } from "react";
import api from "../services/api";
import { Inbox } from "lucide-react";
import { Button, Card, EmptyState, PageHeader } from "../components/ui";

export const ConnectionRequests = () => {
  const [requests, setRequests] = useState([]);

  const fetchRequests = useCallback(async () => {
    try {
      const response = await api.get(
        "/connections/requests"
      );

      setRequests(response.data.pendingRequests);

    } catch (error) {
      console.log(error.response?.data);
    }
  }, []);

  useEffect(() => {
    fetchRequests();
  }, [fetchRequests]);

  const handleAccept = async (connectionId) => {
    try {
      const response = await api.put(
        `/connections/accept/${connectionId}`,
        {}
      );

      alert(response.data.message);

      fetchRequests();

    } catch (error) {
      alert(error.response?.data?.message);
    }
  };

  const handleReject = async (connectionId) => {
    try {
      const response = await api.put(
        `/connections/reject/${connectionId}`,
        {}
      );

      alert(response.data.message);

      fetchRequests();

    } catch (error) {
      alert(error.response?.data?.message);
    }
  };

  return (
    <div>
      <PageHeader
        eyebrow="Network"
        title="Connection Requests"
        description="Review invitations from developers who want to connect with you."
      />

      {requests.length === 0 ? (
        <EmptyState icon={Inbox} title="No connection requests" description="When another developer sends you a request, it will appear here." />
      ) : (
        <div className="grid gap-4">
          {requests.map((request) => (
            <Card
              key={request._id}
              className="transition hover:border-[#0a66c2]/20 hover:shadow-[0_8px_20px_rgba(0,0,0,.065)] flex items-center justify-between gap-4 p-5 max-sm:grid"
            >
              <div className="flex items-center gap-3">
                <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[linear-gradient(135deg,#0a66c2_0%,#833ab4_58%,#f77737_100%)] font-extrabold text-white">
                  {request.sender.username?.slice(0, 1).toUpperCase()}
                </div>
                <div>
                  <h2 className="font-extrabold text-white">
                    {request.sender.username}
                  </h2>
                  <p className="text-sm text-slate-500">
                    {request.sender.email}
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <Button onClick={() => handleAccept(request._id)} variant="success" size="sm">
                  Accept
                </Button>
                <Button onClick={() => handleReject(request._id)} variant="danger" size="sm">
                  Reject
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};
