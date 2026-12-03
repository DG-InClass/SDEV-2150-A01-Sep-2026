// import { redirect } from 'react-router';
import App from './App';
import RouteErrorBoundary from './components/layout/RouteErrorBoundary';
import ResourceDirectoryPage from './pages/ResourceDirectoryPage';
import AdminPage from './pages/AdminPage';
import { createBrowserRouter } from 'react-router';

// import { createResource, updateResource, fetchResourceById, fetchResources} from './api/resources';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: App,
    children: [
      {
        index: true,
        Component: ResourceDirectoryPage,
        ErrorBoundary: RouteErrorBoundary,
        // loader: resourceDirectoryLoader,
      },
      {
        path: 'admin',
        Component: AdminPage,
        ErrorBoundary: RouteErrorBoundary,
        // loader: adminLoader,
        // action: adminAction,
      },
      {
        path: 'admin/:resourceId',
        Component: AdminPage,
        ErrorBoundary: RouteErrorBoundary,
        // loader: adminLoader,
        // action: adminAction,
      },
    ],
  },
]);

// // Loader functions
// export async function resourceDirectoryLoader() {
//   const resources = await fetchResources();
//   return { resources };
// }

// export async function adminLoader({ params }) {
//   const resources = await fetchResources();

//   if (!params.resourceId) {
//     return {
//       resources,
//       resourceId: null,
//       selectedResource: null,
//     };
//   }

//   const selectedResource = await fetchResourceById(params.resourceId);

//   return {
//     resources,
//     resourceId: params.resourceId,
//     selectedResource,
//   };
// }

// // Action functions
// export async function adminAction({ request, params }) {
//   const formData = await request.formData();

//   const payload = {
//     title: formData.get('title'),
//     category: formData.get('category'),
//     summary: formData.get('summary'),
//     location: formData.get('location'),
//     hours: formData.get('hours'),
//     contact: formData.get('contact'),
//     virtual: formData.get('virtual') === 'on',
//     openNow: formData.get('openNow') === 'on',
//   };

//   const isEditing = Boolean(params.resourceId);
//   let savedResource;
//   if(isEditing) {
//     savedResource = await updateResource(params.resourceId, payload);
//   } else {
//     savedResource = await createResource(payload);
//   }

//   return redirect(`/admin/${savedResource.id}`);
// }
