# Lab 8 - Build and deploy Caldova’s Project Agent in Teams with the Teams SDK

## Lab overview

### Scenario

Ananya’s tracker gives the project office one view of every project, but her project teams work in Teams. They want project risks brought into their conversations, and they want to act on them there.

Elena’s team builds the Caldova Project Agent with the Teams SDK. It reads the same project list as the tracker, so updates made in Teams show up in the tracker’s data too.

### What you will build

| **Ask the agent** | **What it does** |
|---|---|
| risks | Sends an Adaptive Card listing every Red or Amber project, and any project above 90% budget burn |
| PRJ-2041 | Sends a project card with an Update status form. Selecting **Update status** writes the change to projects.csv. |
| subscribe | Saves the conversation and posts the risk summary without being asked (a proactive message) |

### Learning objectives

By the end of this lab, you will be able to:

- Create a Teams agent from a template.
- Show project risks and details with Adaptive Cards.
- Update a project’s status from a card.
- Test the agent locally in Agents Playground.
- Register and run the agent in Teams through a dev tunnel.
- Send a proactive message from the agent.
- Use the agent in a team channel and Microsoft 365 Copilot.

## Exercise 1: Create the agent project

1. Open a **Command Prompt** and install the Teams developer CLI and Microsoft 365 Agents Playground:

    +++npm install -g @microsoft/teams.cli @microsoft/m365agentsplayground+++

    ![](./media/image1.png)

2. Create a project from the TypeScript template:

    +++teams project new typescript caldova-project-agent+++

    ![A screenshot of a computer program Description automatically generated](./media/image2.png)

    Open the project folder and install its packages:

    +++cd caldova-project-agent+++

    +++npm install+++

    ![A screenshot of a computer Description automatically generated](./media/image3.png)

    Install the Adaptive Cards and API packages:

    +++npm install @microsoft/teams.cards @microsoft/teams.api+++

    ![A screenshot of a computer Description automatically generated](./media/image4.png)

    Open the project in VS Code:

    +++code .+++

    ![A computer screen with a red box Description automatically generated](./media/image5.png)

3. In the **Explorer** pane on the left, right-click an empty area, select **New Folder**, and name it +++data+++.

    ![](./media/image6.png)

    ![A screenshot of a computer Description automatically generated](./media/image7.png)

4. Drag **projects.csv** from File Explorer (**C:\Users\demouser\Desktop\Lab 8\data**) onto the **data** folder. If VS Code asks, choose to copy it.

    ![A screenshot of a computer Description automatically generated](./media/image8.png)

5. Select **src** > **index.ts** and look at the template. One **App** receives each message and echoes it back.

    ![A screenshot of a computer program Description automatically generated](./media/image9.png)

> **Check:** Explorer shows src/index.ts, package.json and data/projects.csv.

## Exercise 2: Add the Project Agent code

The agent has three files. Copy each one from the lab code files or from Appendix A.

### Task 1: Read the project data

1. Drag **projects.ts** from the extracted zip onto the **src** folder in VS Code.

    ![](./media/image10.png)

2. Open it and find **loadProjects**, **saveProjects** and **atRiskProjects**. The last one returns Red and Amber projects, plus any above 90% budget burn, with Red first.

    This is a read-only step: you look at the code to see what it does. There's nothing to change or run.

    Press **Ctrl+F** in projects.ts and search for each name:

    | **Function** | **What it does** |
    |---|---|
    | loadProjects | Opens data/projects.csv and turns each row into a project the agent can use. |
    | saveProjects | Writes all the projects back to the CSV. This is how **Update status** in Teams saves a change. |
    | atRiskProjects | Picks the projects for the risks card and puts Red first, then Amber. |

### Task 2: Build the Adaptive Cards

1. Create **src/cards.ts** with the code from **C:/LabFiles**.

    ![A screenshot of a computer Description automatically generated](./media/image11.png)

2. Review what it does:
    - **riskSummaryCard** lists the projects that need attention.
    - **projectCard** shows a project and an Update status form. Its button carries the action name **update_status** and the project ID.

    Press **Ctrl+F** in cards.ts and search for each name:

    | **Function** | **What it builds** | **When you see it** |
    |---|---|---|
    | riskSummaryCard | A list of the projects that need attention | When you send risks |
    | projectCard | One project's details, with a status list and an **Update status** button | When you send a project ID, such as PRJ-2041 |

### Task 3: Handle messages, card actions and proactive messages

1. Replace the content of **src/index.ts** with the code from the file at **C:/LabFiles**.

    ![](./media/image12.png)

2. This is another read-only step. Find these three parts in **index.ts**:

    | **Search for** | **What it does** |
    |---|---|
    | `app.on('message'` | Reads what you typed and sends back the risks card, a project card, the subscribe reply or the help text. |
    | `app.on('card.action.update_status'` | Runs when someone selects Update status. It saves the new status and posts who changed it. |
    | `app.send(` | Posts the risk summary 15 seconds after subscribe, without another message from you. |

    > **Note:** The send function keeps the level of the user’s message. In a channel, the agent replies in the thread of the message that @mentioned it.

3. Make sure to **Save** all the files you added so far.

## Exercise 3: Test locally in Agents Playground

1. In **src/index.ts**, temporarily change **const app = new App();** to the line below, then press **Ctrl+S** to save.

    +++const app = new App({ dangerouslyAllowUnauthenticatedRequests: true });+++

    ![](./media/image13.png)

    ![](./media/image14.png)

2. Open **New Terminal** in VS Code.

    ![](./media/image15.png)

3. Select **Command Prompt** in the terminal.

    ![A screenshot of a computer Description automatically generated](./media/image16.png)

4. Start the agent and wait for **listening on port 3978**:

    +++npm run dev+++

    ![A screenshot of a computer Description automatically generated](./media/image17.png)

5. Select the **+** in the terminal panel to open a new **Command Prompt** terminal, then start **Agents Playground**:

    +++agentsplayground+++

    ![A screenshot of a computer Description automatically generated](./media/image18.png)

6. If no browser tab opens, go to +++http://localhost:56150+++.

7. Select **Personal Chat** on the left.

    ![](./media/image19.png)

8. In **Type a message**, type +++hello+++, press **Enter**, and wait for the reply.

    ![A screenshot of a computer Description automatically generated](./media/image20.png)

    ![A screenshot of a computer Description automatically generated](./media/image21.png)

9. Do the same with +++risks+++.

    ![](./media/image22.png)

10. Do the same with +++PRJ-2045+++.

    | **You send** | **What you should see** |
    |---|---|
    | hello | A help message listing what the agent can do |
    | risks | A card titled "Caldova project office: projects at risk" with 6 projects |
    | PRJ-2045 | A card for Compliance reporting automation (Woodgrove Bank), with a status list and an **Update status** button |

    ![A screenshot of a computer Description automatically generated](./media/image23.png)

11. On the PRJ-2045 card, open the **Update status** list, select **Amber**, then select the **Update status** button.

    ![](./media/image24.png)

    ![A screenshot of a computer Description automatically generated](./media/image25.png)

12. In VS Code, open **data** > **projects.csv** and confirm that **PRJ-2045** is now **Amber**.

    ![A screenshot of a computer Description automatically generated](./media/image26.png)

13. Press **Ctrl+C** in **both** terminals in VS Code to stop both programs.

    ![](./media/image27.png)

    ![A screenshot of a computer Description automatically generated](./media/image28.png)

14. In **index.ts**, change the line back to the following and press **Ctrl+S**:

    +++const app = new App();+++

    ![](./media/image29.png)

> **Check:** The risks card lists 6 projects: PRJ-2041 and PRJ-2045 (Red), then PRJ-2042, PRJ-2044, PRJ-2048 and PRJ-2051 (Amber).
>
> Do not skip step 14. The temporary setting turns off the check that requests really come from Teams. Leave **subscribe** for Exercise 4, because it needs credentials you create there.

## Exercise 4: Run the agent in Teams

### Task 1: Sign in and expose the agent

1. In the **terminal** where you ran **agentsplayground**, sign in to the Teams developer CLI and check your permissions:

    +++teams login+++

    +++teams status+++

2. Confirm the output shows **Sideloading: enabled**. If it says disabled or not allowed, stop and ask your instructor.

    > **Note:** If it says **Sideloading: could not determine**, you can ignore that message for now. It means the tool could not complete its check, not that you are blocked. Check in **Teams** (+++https://teams.microsoft.com+++) instead: go to **Apps** > **Settings (Manage your apps)** > **Upload an app**. If you see **Upload a custom app**, continue to the next step. If you see only **Submit an app to your org**, stop and ask your instructor.

    ![A screenshot of a computer Description automatically generated](./media/image30.png)

    ![A screenshot of a computer Description automatically generated](./media/image31.png)

3. Open a new **Command Prompt** terminal and install **dev tunnel** (Windows shown; on Mac use the install script from the Teams SDK quickstart):

    +++winget install Microsoft.devtunnel+++

    ![A screenshot of a computer Description automatically generated](./media/image32.png)

4. Sign in, create a tunnel for port 3978 and host it:
    - **Sign in with your account when the browser opens:**

        +++devtunnel user login+++

        ![](./media/image33.png)

        ![A screenshot of a computer Description automatically generated](./media/image34.png)

    - **Create the tunnel:**

        +++devtunnel create --allow-anonymous+++

        ![A screenshot of a computer program Description automatically generated](./media/image35.png)

    - **Connect it to your agent’s port:**

        +++devtunnel port create -p 3978+++

        ![A screenshot of a computer program Description automatically generated](./media/image36.png)

    - **Start it:**

        +++devtunnel host+++

5. Copy the **Connect via browser** URL and leave the tunnel running.

    ![A screenshot of a computer program Description automatically generated](./media/image37.png)

### Task 2: Register and install the agent

1. In the project terminal, register the agent with Teams. Replace **YOUR-TUNNEL-URL** with the URL you copied in the previous step:

    +++npx "@microsoft/teams.cli@4.0.0-preview.2" app create --endpoint YOUR-TUNNEL-URL/api/messages --name caldova-project-agent --env .env+++

    Use your own **Connect via browser** URL from the devtunnel host terminal. Use the one with **-3978** in it, include https://, and remove any / at the end. Keep /api/messages as it is.

    For example, if your URL is https://abc123-3978.use.devtunnels.ms, the endpoint is: https://abc123-3978.use.devtunnels.ms/api/messages

    ![A screenshot of a computer Description automatically generated](./media/image38.png)

2. At **confirm creation?**, enter +++Y+++.

    ![A screenshot of a computer program Description automatically generated](./media/image39.png)

3. When the menu appears, select **Install in Teams**.

    ![A screenshot of a computer Description automatically generated](./media/image40.png)

4. Leave the **Teams** dialog open. You can minimize it for now.

    ![A screenshot of a computer Description automatically generated](./media/image41.png)

5. Go back to the terminal and select **Done**.

    ![A screenshot of a computer Description automatically generated](./media/image42.png)

    ![A screenshot of a computer Description automatically generated](./media/image43.png)

6. Check that a file named **.env** appears.

    ![A screenshot of a computer Description automatically generated](./media/image44.png)

    > **Important:** The **.env** file holds a secret. Do not share it, screenshot it or commit it to source control.

7. Start the agent and wait until it’s listening on port 3978:

    +++npm run dev+++

    ![](./media/image45.png)

8. In Teams, select **Add** in the installer dialog, then **Open** to open a one-on-one chat with the agent.

> **Expected result:** The .env file now contains CLIENT_ID, CLIENT_SECRET and TENANT_ID, and the agent replies in Teams.
>
> **Important:** Don’t commit the .env file to source control. It contains the agent’s client secret.

**If the Teams window stays on the loading screen:**

1. Close the Teams window. Leave the terminals running in VS Code.

2. In terminal B, in the project folder, run this and select **caldova-project-agent**:

    +++npx "@microsoft/teams.cli@4.0.0-preview.2" app get+++

    ![A screenshot of a computer Description automatically generated](./media/image46.png)

3. Copy the **install link** and open it in the browser where you are signed in to Teams with your lab account.

    ![A screenshot of a computer program Description automatically generated](./media/image47.png)

4. If the browser asks to open Microsoft Teams, select **Cancel**, then select **Use the web app instead**.

    ![A screenshot of a computer Description automatically generated](./media/image48.png)

    ![A screenshot of a computer Description automatically generated](./media/image49.png)

5. Select **Add**, then **Open**, and send +++hello+++.

**If Teams says “This app cannot be found”:**

The agent is already registered, so do not run app create again. Upload the app package yourself instead.

1. Select **Close** on the message.

    ![](./media/image50.png)

2. In terminal B, in the project folder, run this and select **caldova-project-agent**:

    +++npx "@microsoft/teams.cli@4.0.0-preview.2" app package download -o caldova-project-agent.zip+++

    ![A screenshot of a computer Description automatically generated](./media/image51.png)

3. Wait for **Package saved to caldova-project-agent.zip**. Do not unzip the file.

    ![A screenshot of a computer Description automatically generated](./media/image52.png)

4. In Teams in the browser, select your profile picture and check that you are signed in with your lab account.

5. Go to **Apps** > **Manage your apps** > **Upload an app** > **Upload a custom app**.

    ![](./media/image53.png)

    ![A screenshot of a computer Description automatically generated](./media/image54.png)

    ![A screenshot of a computer Description automatically generated](./media/image55.png)

6. Choose **caldova-project-agent.zip** from your project folder. Make sure the zip file is inside the main project folder.

    ![A screenshot of a computer Description automatically generated](./media/image56.png)

7. Select **Add**, then **Open**.

    ![A screenshot of a computer Description automatically generated](./media/image57.png)

    ![A screenshot of a computer Description automatically generated](./media/image58.png)

8. Check that the devtunnel host terminal is still running, then send +++hello+++.

    ![A screenshot of a computer Description automatically generated](./media/image59.png)

### Task 3: Use the agent

1. In the chat, send +++risks+++, then +++PRJ-2041+++.

    ![](./media/image60.png)

2. Scroll down on the card to **Update status** and change **Red** to **Amber**. If it already shows Amber, choose a different status.

    ![](./media/image61.png)

3. Select the **Update status** button. The agent replies with the old status, the new status and your name. For example: “PRJ-2041 (Northwind Traders) changed from Red to Amber.”

    ![A screenshot of a computer Description automatically generated](./media/image62.png)

4. Send +++PRJ-2041+++ again to see the new status.

    ![A screenshot of a computer Description automatically generated](./media/image63.png)

5. Send +++subscribe+++, then wait 15 seconds without typing.

    ![A screenshot of a computer Description automatically generated](./media/image64.png)

> **Check:** The agent posts “Good morning! Here is today’s risk summary.” and the risk card without another message from you. The card shows the new status for PRJ-2041.

![A screenshot of a computer Description automatically generated](./media/image65.png)

> **Optional:** To restore the original data, send PRJ-2041 again and change the status back to **Red**.

> **Expected result:** The cards render in Teams, the update is confirmed with your name, and about 15 seconds after subscribe the agent posts “Good morning! Here is today’s risk summary.” with the card, without you sending anything.

## Exercise 5: Bring the agent to a team channel and Copilot

1. In terminal B, list your apps. Copy the ID in brackets next to **caldova-project-agent**, then press **Ctrl+C** to close the list:

    +++npx "@microsoft/teams.cli@4.0.0-preview.2" app list+++

    ![](./media/image66.png)

2. Add the new scopes, with the ID you copied in the previous step in place of **YOUR-APP-ID**:

    +++npx "@microsoft/teams.cli@4.0.0-preview.2" app update YOUR-APP-ID --scopes "personal,team,groupChat,copilot"+++

    ![A screenshot of a computer Description automatically generated](./media/image67.png)

3. Download the updated app package. Do not reuse the zip file from Exercise 4, because it does not include the new scopes:

    +++npx "@microsoft/teams.cli@4.0.0-preview.2" app package download YOUR-APP-ID -o teams-app-exercise5.zip+++

    ![A screenshot of a computer Description automatically generated](./media/image68.png)

4. In Teams in the browser, go to **Apps** > **Manage your apps** > **Upload an app** > **Upload a custom app**. Choose **teams-app-exercise5.zip** from your project folder.

    ![A screenshot of a computer Description automatically generated](./media/image69.png)

    ![A screenshot of a computer Description automatically generated](./media/image70.png)

5. If Teams says the app already exists, remove **caldova-project-agent** in **Manage your apps**, then upload the zip file again.

6. In the app window, select **Add** and wait for **Added successfully!** Do not select **Open** yet.

    ![](./media/image71.png)

    ![A screenshot of a computer Description automatically generated](./media/image72.png)

7. Under **Or choose a place to use the app**, select the channel your instructor gave you, or the **General** channel of your own team. Then select the **Go** button at the bottom to continue.

    ![A screenshot of a computer Description automatically generated](./media/image73.png)

8. In that channel, start a new post. Type +++@caldova-project-agent+++ and pick the agent from the list.

    ![A screenshot of a computer Description automatically generated](./media/image74.png)

    ![A screenshot of a computer Description automatically generated](./media/image75.png)

9. Type +++risks+++ and send it.

    ![A screenshot of a computer Description automatically generated](./media/image76.png)

    ![A screenshot of a computer Description automatically generated](./media/image77.png)

10. Open **Microsoft 365 Copilot** at +++https://m365.cloud.microsoft/chat+++. Find **caldova-project-agent** under **Agents** and send +++risks+++.

    ![](./media/image78.png)

    ![A screenshot of a computer Description automatically generated](./media/image79.png)

    ![A screenshot of a computer Description automatically generated](./media/image80.png)

> **Check:** The channel reply appears in the thread under your post. Copilot answers the same request.
>
> **Optional:** Copy data/projects.csv into the **Caldova-Project-Tracker** folder from Lab 1 and refresh the tracker to see the status you changed.
>
> When you finish, press **Ctrl+C** in terminals A and C.

## Conclusion

You built the Caldova Project Agent with the Teams SDK, tested it locally, and ran it in Teams and Microsoft 365 Copilot. Project teams can now see risks and update a project’s status from the conversations they already work in.

In this lab, you:

- Created a Teams agent from a template and connected it to Caldova’s project list.
- Used Adaptive Cards to show project risks and collect status updates.
- Tested the agent in Agents Playground before running it in Teams.
- Registered the agent and connected it to Teams through a dev tunnel.
- Sent a proactive message, so the agent could post without being asked.
- Used the same agent in a personal chat, a team channel and Copilot.

### What this means for Caldova

- **Risks are easier to see.** Teams can ask for Red and Amber projects, and any project above 90% budget burn, without opening the tracker.
- **Updates happen where people work.** A project’s status can be changed from a card in Teams, and the reply shows who changed it.
- **The project office and project teams use the same data format.** Ananya’s tracker can show the changes made in Teams once the updated projects.csv is copied to it.
- **Teams can discuss risks together.** In a channel, everyone sees the agent’s reply in the same thread.

### Before Caldova uses it for real

This lab version runs only while your computer and the tunnel are running, and the risk summary is sent once after you subscribe. For everyday use, Caldova would need to host the agent, keep project data in a shared location, schedule the morning summary, and control who can change a project’s status.
