# Stage 1

## Approach

The notification system receives notifications from the Notification API.

Priority is determined using notification type and recency.

### Priority Order

1. Placement
2. Result
3. Event

### Implementation

- Assign weight to each notification type.
- Placement = 3
- Result = 2
- Event = 1

### Processing Steps

1. Fetch notifications.
2. Sort notifications by weight descending.
3. If weights are equal, sort by latest timestamp.
4. Return top 10 notifications.

### Handling New Notifications

For continuous incoming notifications, a priority queue (max heap) can be used.

Insertion:
- O(log n)

Retrieving highest priority notification:
- O(log n)

This ensures efficient maintenance of the top notifications even when new notifications arrive continuously.

### Complexity

Sorting:
- O(n log n)

Space:
- O(n)