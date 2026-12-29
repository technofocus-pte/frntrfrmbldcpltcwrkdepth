# Lab 12 - The Controlled Copilot Cowork Pilot – Estimating Usage, Managing Spend

**Estimated duration:** 40 minutes

## Lab Overview

Caldova Pharma is piloting Microsoft Copilot Cowork with a small group before a wider rollout. Cowork is billed by usage in **Copilot Credits** (pay-as-you-go is $0.01 per credit), and each task consumes credits based on model use, context retrieval, tool calls and runtime. Cowork stays off until an admin creates a **spending policy** that includes the user and selects Cowork.

The finance team wants the pilot run as a FinOps exercise: know what it will cost before it starts, cap what it can cost while it runs, and review what it did cost afterwards. This lab follows that cycle:

- **Inform:** estimate credits and budget with the Cowork estimator, and measure real task cost with /cost.
- **Optimize:** set a spending policy with a policy limit, a per-user limit and a billing method.
- **Operate:** set alerts, handle credit requests, and review consumption against the estimate.

**By the end of this lab, you will be able to:**

- Turn on usage-based billing for Copilot Credits in Cost management
- Estimate monthly Cowork credits and budget with the Cowork estimator
- Measure the credits a real Cowork task uses with /cost
- Create a Cowork spending policy with a policy limit and a per-user limit
- Configure threshold notifications and review credit requests
- Review credit consumption and limit utilization, and compare actual spend with the estimate

## Lab Prerequisites

- A tenant where Microsoft Copilot Cowork is available and the pilot users hold Microsoft Copilot licenses (Cowork requires the license)
- An admin account that can turn on usage-based billing and manage **Cost management** in the Microsoft 365 admin center (confirm the required role in Microsoft Learn)
- At least five test users, for example pilot.user01@caldovapharma.com through pilot.user05@caldovapharma.com
- A modern browser (Microsoft Edge or Chrome)
- Lab files: **Caldova_Pilot_Users.csv**, **Caldova_Cowork_Baseline_Usage.csv**, **Caldova_Cowork_Spend_Estimator.xlsx**

## Exercise 1: Turn On Usage-Based Billing

### Task 1: Open Cost management

1. Sign in to the **Microsoft 365 admin center** at +++https://admin.microsoft.com+++.

    ![](./images/image1.png)

2. In the left navigation, select **Copilot**, then **Cost management**.

    ![](./images/image2.png)

### Task 2: Activate usage-based billing

1. If usage-based billing is not yet on, click **Get Started**. A panel titled **Activate the default spending policy for your organization** opens.

    ![](./images/image3.png)

2. Review the default policy before you activate it, and confirm it does not give Cowork to more people than the pilot. Cancel if the defaults are broader than you want.

    ![](./images/image4.png)

    ![](./images/image5.png)

> **Note:** Cowork is off until a spending policy includes the user and selects Cowork. A user outside every Cowork policy cannot run Cowork.

## Exercise 2: Estimate Cowork Credits and Budget (Inform)

Microsoft publishes no fixed price per task, so you combine the Cowork estimator with a measured baseline.

### Task 1: Model usage in the Cowork estimator

1. Open the **Customer Cowork Estimator**: +++https://coworkestimator.com/+++

2. Enter +++40+++ Corporate Knowledge Workers.

    ![](./images/image6.png)

3. Assign the users to light, medium and heavy usage profiles. For the lab, use +++20+++ light, +++15+++ medium and +++5+++ heavy. Keep the other numbers as they are.

    ![](./images/image7.png)

4. Review the summary: **Estimated monthly Copilot Credits**, **Estimated monthly Cowork budget** and **Average price per user per month**.

    ![](./images/image8.png)

5. Record the three figures. Treat them as a starting point, not a quote.

### Task 2: Measure real task cost with /cost

1. Sign in to +++https://copilot.cloud.microsoft/+++.

2. Switch to the **Cowork** tab.

    ![](./images/image9.png)

3. **Use the following prompt as the Light task and record the number of credits used:**

    +++Draft a polite email to the Clinical Operations team reminding them that site activation checklists for Study CAL-204 are due this Friday. Keep it under 120 words.+++

    ![](./images/image10.png)

    ![](./images/image11.png)

    ![](./images/image12.png)

4. **Use the following prompt as the Medium task and record the number of credits used:**

    +++Create a one-page SOP draft titled "Reviewing Clinical Study Reports for Consistency" with purpose, scope, roles, step-by-step procedure, and a short revision history table.+++

    ![](./images/image13.png)

    ![](./images/image14.png)

5. **Use the following prompt as the Heavy task and record the output:**

    +++Create a 6-slide PowerPoint for a leadership update on the CAL-204 study: status, enrollment, key risks, mitigation actions, timeline, and decisions needed. Use fictional figures, and add speaker notes.+++

    ![](./images/image15.png)

    ![](./images/image16.png)

6. Record the credits per task for each user.

    [TABLE]

## Exercise 3: Create the Cowork Spending Policy

A spending policy decides who can use Cowork, how many credits they can consume per month, and which billing method pays. It is a limit, not a reservation: it does not allocate credits to users.

### Task 1: Add the policy

1. In the Microsoft 365 admin center, go to **Copilot** > **Cost management**.

    ![](./images/image17.png)

2. Select the **Configuration** tab and click **+ Add spending policy**.

    ![](./images/image18.png)

3. Enter the policy name +++Caldova Cowork Pilot Policy+++.

    ![](./images/image19.png)

4. Set the policy scope to the 40 pilot users listed in **Caldova_Pilot_Users.csv**.

    ![](./images/image20.png)

### Task 2: Set the limits

1. Set the **Monthly spending limit for policy** to +++260000+++ credits (about $2,600). This sits just above the 252,000-credit planning budget.

    ![](./images/image21.png)

2. Set the **monthly per-user limit** to +++12000+++ credits (about $120). Microsoft requires at least 2,000 credits per user per month for Cowork.

    ![](./images/image22.png)

    > **Note:** Confirm whether your tenant shows limits in credits or in dollars. Set the per-user limit as a guardrail for heavy users, not as an equal share: an equal share of the planning budget is 6,300 credits per user.

3. Click **Next**, review the **Billing method** and summary, and click **Create policy**.

    ![](./images/image23.png)

> **FinOps tip:** Pay-as-you-go is the recommended starting point while there is no usage baseline. Move to a Copilot Credit Pre-purchase plan (P3) or prepaid capacity once usage is predictable. Some partner guidance suggests covering about 70–75% of monthly usage with prepaid capacity, not 100%.

## Exercise 4: Configure Alerts and Credit Requests

### Task 1: Set threshold notifications

1. Go to **Copilot** > **Cost management** > **Configuration**.

    ![](./images/image24.png)

2. Select **Caldova Cowork Pilot Policy**.

    ![](./images/image25.png)

3. Turn the **Alerts** toggle on. Under the usage threshold for the policy, set alerts at +++75+++% of the policy limit.

    ![](./images/image26.png)

4. Add the admin mailbox and the finance owner as recipients and click **Save**.

### Task 2: Let users see their own usage

1. Ask a pilot user to enter +++/cost+++ in Cowork.

2. Confirm they can see the credits used this month and the credits remaining.

    ![](./images/image27.png)

> **FinOps tip:** Users who can see their own usage change their behavior. Share the /cost habit during pilot onboarding.

## Exercise 5: Review Consumption Against the Estimate

1. Open the **Consumption** tab.

    ![](./images/image28.png)

2. Review credits by spending policy, user and service.

    ![](./images/image29.png)

3. Compare the actual credits per task with the 80-credit assumption from Exercise 2.

## Lab Validation Checklist

- ☐ Usage-based billing is on and the default policy was reviewed
- ☐ Estimator summary and /cost baseline are recorded, and a planning budget in credits was calculated
- ☐ The Caldova Cowork Pilot Policy selects Cowork, has a policy limit, a per-user limit of at least 2,000 credits, and a billing method
- ☐ Threshold notifications are set at policy and user level
- ☐ A user outside the policy cannot use Cowork
- ☐ You reviewed Limit utilization and the Consumption tab and recorded the variance from the estimate

## Summary

You estimated Cowork credits and budget, measured real task cost, created a spending policy with limits and alerts, and reviewed consumption against the estimate. Caldova Pharma now has a controlled, repeatable FinOps cycle for the Cowork pilot.
