<div  align="center">
    <div align="center">
        <img src="/assets/logo.png" alt="logo" width="200" height="auto" />
    </div>
    <h1 align="center">• SquadSync •</h1>  
    <p  align="center">
        Slack-style team communication app with instant messaging, threaded conversations and file sharing.        
    </p>
    <p align="center">
        Powered by Next.js, Convex, and Shadcn UI.
    </p>
</div>

---

## ⚡ Features

-  Real-time messaging (powered by Convex)
-  Create & manage channels
-  Direct messaging
-  User authentication
-  Persistent chat history
-  Responsive design
-  Clean, modern component system (Shadcn UI)

---

## 👾 Tech Stack  

<p align="center">
  <a href="https://skillicons.dev">
    <img src="https://skillicons.dev/icons?i=ts,react,nextjs,tailwind,vercel" />
  </a>
</p>  

---

## 🖥️ Preview
<div align="center">
    <img  src="/assets/screenshot-1.png"  alt="Screenshot"  width="800"  height="419"/>
    <br/>
    <img  src="/assets/screenshot-2.png"  alt="Screenshot"  width="800"  height="419"/>
    <br/>
    <img  src="/assets/screenshot-3.png"  alt="Screenshot"  width="800"  height="419"/>
</div>

---

## 🧩 Setup Guide

### 1️. Clone the Repository

```bash
git clone https://github.com/nithya711/squad-sync.git
cd squad-sync
```

### 2️. Set Up Environment Variables

Create `.env.local` file in the root directory

```env
CONVEX_DEPLOYMENT=dev:<deployment-name>

NEXT_PUBLIC_CONVEX_URL=https://<deployment-name>.convex.cloud

NEXT_PUBLIC_CONVEX_SITE_URL=https://<deployment-name>.convex.site
```

### 3. Convex Deployment

- Visit [https://convex.dev](https://convex.dev)
- Log in to your account or sign up.
- Once logged in, create a new deployment.
- Replace `<deployment-name>` in the `.env.local` file with your deployment name.
- In the Convex dashboard, find the public URL and site URL associated with your deployment.
- Replace the Convex URL and Site URL in the `.env.local` file with your Convex public URL and Convex site URL.

### 4. Initialise Convex Auth Development Keys

To setup your project for authenticating via the library, run the initialization command: 

```bash
npx @convex-dev/auth
```

### 5. Setting Up Google OAuth

**1. Create a Google Cloud project**

- Visit [https://console.cloud.google.com](https://console.cloud.google.com).
- Create a new project.
- Enable the **Google OAuth 2.0** API by navigating to **APIs & Services > Library** and searching for **Google OAuth 2.0**.

**2. Create OAuth credentials**

- In the **APIs & Services > Credentials** section, click **Create Credentials** and choose **OAuth 2.0 Client IDs**.
- Select **Web Application** for the application type.
- Set the **Authorized Redirect URI** to your Convex backend's **HTTP Actions URL**.
- Click **Create**. Note down the **Client ID** and **Client Secret**.

**3. Set Google OAuth environment variables in Convex**

Run the following commands:

```bash
npx convex env set AUTH_GOOGLE_CLIENT_ID your-google-client-id
npx convex env set AUTH_GOOGLE_CLIENT_SECRET your-google-client-secret
```

### 6. Setting Up GitHub OAuth

**1. Create a GitHub OAuth application**

- Visit [https://github.com/settings/developers](https://github.com/settings/developers).
- Under **OAuth Apps**, choose **New OAuth App**.
- Fill the details:

  - **Application Name**: Name of your application.
  - **Homepage URL**: E.g. `http://localhost:3000` for local development.
  - **Authorization Callback URL**: Set this to your Convex backend's **HTTP Actions URL**.

- Note down the **Client ID** and **Client Secret**.

**2. Set GitHub OAuth environment variables in Convex**

Run the following commands:

```bash
npx convex env set AUTH_GITHUB_ID your-github-client-id
npx convex env set AUTH_GITHUB_SECRET your-github-client-secret
```

### 7. Install Project Dependencies 

```bash
npm install --legacy-peer-deps
```

### 8. Run the Application

Start the backend

```bash
npx convex dev
```  

Start the frontend

```bash
npm run dev
```