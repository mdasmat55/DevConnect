import { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";
import { Search as SearchIcon } from "lucide-react";
import { Button, Card } from "../components/ui";
import { normalizeSkills } from "../utils/skills";
import { ProfileAvatar } from "../components/profile/ProfileAvatar";

export const Search = () => {
  const [query, setQuery] = useState("");
  const [profiles, setProfiles] = useState([]);

  const navigate = useNavigate();

  const handleSearch = async () => {
    try {
      const response = await api.get(
        `/profile/search?q=${query}`
      );

      setProfiles(response.data.profiles);

    } catch (error) {
      console.log(error.response?.data);
    }
  };

  return (
    <Card className="p-5">
      <div className="mb-4">
        <p className="text-sm font-bold text-white">Discover developers</p>
        <p className="text-sm text-slate-500">Search by username and open a public profile.</p>
      </div>

      <div className="flex gap-2 max-sm:grid">
        <input
          type="text"
          placeholder="Search by username..."
          value={query}
          onChange={(e) => {
            const value = e.target.value;
            setQuery(value);
            if (!value.trim()) {
              setProfiles([]);
            }
          }}
          className="min-w-0 flex-1 rounded-xl border border-slate-700 bg-slate-950/60 px-4 py-3 text-slate-100 outline-none placeholder:text-slate-600 focus:border-cyan-300 focus:ring-3 focus:ring-cyan-300/15"
        />

        <Button onClick={handleSearch} disabled={!query.trim()}>
          <SearchIcon size={17} />
        </Button>
      </div>

      <div className="mt-4 space-y-2">
      {profiles.map((profile) => (
        <button
          key={profile._id}
          onClick={() =>
            navigate(`/profile/${profile.user._id}`)
          }
          className="transition hover:border-[#0a66c2]/20 hover:shadow-[0_8px_20px_rgba(0,0,0,.065)] flex w-full items-center gap-3 rounded-lg border border-white/10 bg-slate-900 p-3 text-left"
        >
          <ProfileAvatar src={profile.avatar} name={profile.user.username} size="sm" />

          <div className="min-w-0">
            <h3 className="font-bold text-white">{profile.user.username}</h3>

            <p className="mt-1 text-sm text-slate-500">{profile.headline}</p>

            <p className="mt-2 text-xs font-semibold uppercase text-slate-500">
              {normalizeSkills(profile.skills).join(", ")}
            </p>
          </div>
        </button>
      ))}
      </div>
    </Card>
  );
};