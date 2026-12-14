import { test, expect } from '@playwright/test';

test('Test codegen', async ({ page }) => {
  // Unique title per run so we never collide with events/bookings from earlier runs
  const eventTitle = `Saurabh test ${Date.now()}`;

  // Login
  await page.goto('https://eventhub.rahulshettyacademy.com/login');
  await page.getByRole('textbox', { name: 'Email' }).fill('saurabhd4498@gmail.com');
  await page.getByRole('textbox', { name: 'Password' }).fill('Mouse1998@98');
  await page.getByRole('button', { name: 'Sign In' }).click();

  // Create a new event
  await page.getByTestId('nav-events').click();
  await page.getByRole('button', { name: 'Add New Event' }).click();
  await page.getByTestId('event-title-input').fill(eventTitle);
  await page.getByRole('textbox', { name: 'City*' }).fill('Pune');
  await page.getByRole('textbox', { name: 'Venue*' }).fill('Pune');
  await page.getByRole('textbox', { name: 'Event Date & Time*' }).fill('2029-07-13T14:12');
  await page.getByRole('spinbutton', { name: 'Price ($)*' }).fill('12');
  await page.getByRole('spinbutton', { name: 'Total Seats*' }).fill('500');
  await page.getByTestId('add-event-btn').click();

  // Open the event and book 2 tickets
  await page.getByTestId('nav-events').click();
  await page.getByRole('link', { name: eventTitle }).click();
  await page.getByRole('button', { name: '+' }).click();
  await page.getByRole('textbox', { name: 'Full Name*' }).fill('Saurabh');
  await page.getByTestId('customer-email').fill('saurabhd4498@gmail.com');
  await page.getByRole('textbox', { name: 'Phone Number*' }).fill('9130567721');
  await page.getByRole('button', { name: 'Confirm Booking' }).click();

  // Verify the booking shows up in My Bookings with the right total (2 x $12)
  await page.getByRole('button', { name: 'View My Bookings' }).click();
  const bookingCard = page
    .locator('div')
    .filter({ has: page.getByRole('heading', { name: eventTitle }) })
    .filter({ has: page.getByRole('button', { name: 'View Details' }) })
    .last();
  await expect(bookingCard).toBeVisible();
  await expect(bookingCard).toContainText('$24');
  await expect(bookingCard).toContainText('2 tickets');

  // Booking details page shows the same event
  await bookingCard.getByRole('button', { name: 'View Details' }).click();
  await expect(page.getByText(eventTitle).first()).toBeVisible();
  await page.getByRole('button', { name: '← Back to My Bookings' }).click();

  // Seats reduced by the 2 booked tickets
  await page.getByTestId('nav-events').click();
  const eventCard = page
    .locator('div')
    .filter({ has: page.getByRole('link', { name: eventTitle }) })
    .last();
  await expect(eventCard.getByText('498 seats available')).toBeVisible();
});
