import { Link } from "react-router-dom";
import { MapPin, Plus } from "lucide-react";

import { Button, Card } from "../ui";
import { ProfileAvatar } from "./ProfileAvatar";

export const ProfileSummaryCard = ({ profile }) => {
  if (!profile) {
    return (
      <Card className="grid gap-4 text-left p-5">
        <ProfileAvatar size="md" name="Developer" />
        <div>
          <h2>Complete your profile</h2>
          <p>Add your photo, headline, and projects so your network knows what you build.</p>
          <Link to="/create-profile">
            <Button className="mt-4 w-full" variant="secondary" size="sm">
              <Plus size={16} /> Create profile
            </Button>
          </Link>
        </div>
      </Card>
    );
  }

  return (
    <Card className="w-full overflow-hidden">
      <div className="h-23 overflow-hidden bg-slate-800">
        {profile.coverImage ? (
          <img src={profile.coverImage} alt={`${profile.user?.username} cover`} />
        ) : (
          <div className="h-full w-full bg-slate-800" />
        )}
      </div>

      <div className="px-5 pb-5 text-center">
        <ProfileAvatar
          src={profile.avatar}
          name={profile.user?.username}
          size="lg"
          className="-mt-12 border-4 border-white"
        />

        <h2>{profile.user?.username}</h2>
        <p>{profile.headline || "Developer on DevConnect"}</p>

        {profile.location && (
          <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-slate-500">
            <MapPin size={14} /> {profile.location}
          </span>
        )}

        <Link to="/profile">
          <Button className="mt-4 w-full" variant="secondary" size="sm">
            View profile
          </Button>
        </Link>
      </div>
    </Card>
  );
};
