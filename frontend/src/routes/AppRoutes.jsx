import { Route, Routes } from 'react-router-dom';

import { ConnectionRequests } from '../pages/ConnectionRequests';
import { CreateProfile } from '../pages/CreateProfile';
import { CreateProject } from '../pages/CreateProject';
import { EditProfilePage } from '../pages/EditProfilePage';
import { EditProject } from '../pages/EditProject';
import { Home } from '../pages/Home';
import { Login } from '../pages/Login';
import { MyConnections } from '../pages/MyConnections';
import { MyPosts } from '../pages/MyPosts';
import { NotFound } from '../pages/NotFound';
import { Notifications } from '../pages/Notifications';
import { Profile } from '../pages/Profile';
import { PublicProfile } from '../pages/PublicProfile';
import { Register } from '../pages/Register';
import { SinglePost } from '../pages/SinglePost';

export const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/edit-profile" element={<EditProfilePage />} />
      <Route path="/create-profile" element={<CreateProfile />} />
      <Route path="/create-project" element={<CreateProject />} />
      <Route path="/edit-project/:projectId" element={<EditProject />} />
      <Route path="/profile/:userId" element={<PublicProfile />} />
      <Route path="/connection-requests" element={<ConnectionRequests />} />
      <Route path="/my-connections" element={<MyConnections />} />
      <Route path="/my-posts" element={<MyPosts />} />
      <Route path="/notifications" element={<Notifications />} />
      <Route path="/posts/:postId" element={<SinglePost />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};
