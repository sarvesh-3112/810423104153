const notificationsData = {
  notifications: [
    {
      ID: "0a564598-fa1a-438f-9457-1caa953a5335",
      Type: "Placement",
      Message: "Meta Platforms Inc. hiring",
      Timestamp: "2026-06-24 02:05:56"
    },
    {
      ID: "74d2cc6c-6e68-4d1f-9652-ffdb22c7993e",
      Type: "Result",
      Message: "project-review",
      Timestamp: "2026-06-23 17:05:43"
    },
    {
      ID: "5c629d3b-9608-47b4-a355-1d6e3aabe092",
      Type: "Result",
      Message: "end-sem",
      Timestamp: "2026-06-23 12:05:30"
    },
    {
      ID: "f16ab220-5f5d-42b5-8a8b-080380804bea",
      Type: "Event",
      Message: "traditional-day",
      Timestamp: "2026-06-24 01:35:17"
    },
    {
      ID: "ca8011fe-f40c-4145-aebc-6b9bc87912b7",
      Type: "Result",
      Message: "internal",
      Timestamp: "2026-06-23 21:35:04"
    },
    {
      ID: "bb146370-5334-45c2-8dd0-c551c4513f86",
      Type: "Event",
      Message: "induction",
      Timestamp: "2026-06-23 23:34:51"
    },
    {
      ID: "feb8bbc3-d2f9-4ed6-919e-f719b7374b3d",
      Type: "Event",
      Message: "cult-fest",
      Timestamp: "2026-06-23 11:04:38"
    },
    {
      ID: "a5f83cb3-231d-4754-ac41-74390e6d2c6e",
      Type: "Result",
      Message: "external",
      Timestamp: "2026-06-23 23:34:25"
    },
    {
      ID: "99b7ec3d-3905-4163-8a52-c443eadf4b1a",
      Type: "Result",
      Message: "mid-sem",
      Timestamp: "2026-06-24 05:34:12"
    },
    {
      ID: "782df107-d153-4c69-b696-8de65fe6a8e0",
      Type: "Event",
      Message: "tech-fest",
      Timestamp: "2026-06-23 16:33:59"
    },
    {
      ID: "c01eb420-2b09-4e0a-8bbb-b7224fc1905c",
      Type: "Event",
      Message: "tech-fest",
      Timestamp: "2026-06-24 03:33:46"
    },
    {
      ID: "5f966eed-8cb6-40e6-9578-ef257d6b6ca7",
      Type: "Event",
      Message: "traditional-day",
      Timestamp: "2026-06-23 10:33:33"
    },
    {
      ID: "cd89d1e0-cfd9-43d0-ba1a-6a11f3f96c3c",
      Type: "Result",
      Message: "external",
      Timestamp: "2026-06-24 02:03:20"
    },
    {
      ID: "4f24bf90-823f-4669-a148-4ce6c57c2dd0",
      Type: "Placement",
      Message: "Tesla Inc. hiring",
      Timestamp: "2026-06-23 10:03:07"
    },
    {
      ID: "a4c39350-1991-4d0b-abfc-b4c66cb94a93",
      Type: "Placement",
      Message: "Visa Inc. hiring",
      Timestamp: "2026-06-23 21:02:54"
    },
    {
      ID: "27e381f6-3273-4bde-b0e2-bdbf3962ab8c",
      Type: "Result",
      Message: "external",
      Timestamp: "2026-06-23 14:32:41"
    },
    {
      ID: "ae09ce13-c1c1-4c4e-a2b0-07d286733e0c",
      Type: "Result",
      Message: "end-sem",
      Timestamp: "2026-06-23 21:02:28"
    },
    {
      ID: "7cc93742-12ed-48c5-9b8d-95f785135ed7",
      Type: "Placement",
      Message: "Apple Inc. hiring",
      Timestamp: "2026-06-23 18:02:15"
    },
    {
      ID: "dc0ace35-713c-4a0a-a49d-ae12acf73d3f",
      Type: "Event",
      Message: "cult-fest",
      Timestamp: "2026-06-23 09:32:02"
    },
    {
      ID: "22aa7cbe-09a0-4f06-9aa9-ff31108769d0",
      Type: "Placement",
      Message: "Advanced Micro Devices Inc. hiring",
      Timestamp: "2026-06-23 18:01:49"
    }
  ]
};

const weights = {
  Placement: 3,
  Result: 2,
  Event: 1
};

const sortedNotifications = notificationsData.notifications.sort((a, b) => {
  const weightDiff = weights[b.Type] - weights[a.Type];

  if (weightDiff !== 0) {
    return weightDiff;
  }

  return new Date(b.Timestamp) - new Date(a.Timestamp);
});

const top10 = sortedNotifications.slice(0, 10);

console.log("Top 10 Priority Notifications");
console.table(top10);