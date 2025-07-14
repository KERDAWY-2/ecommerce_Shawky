import { generateAccessToken, paypal } from "../lib/paypal";

test("generate token paypal", async () => {
  const tokenResponse = await generateAccessToken();

  console.log(tokenResponse);

  expect(typeof tokenResponse).toBe("string");
  expect(tokenResponse.length).toBeGreaterThan(0);
});

// Test to create a paypal order
test("creates a paypal order", async () => {
  const price = 10.0;

  const orderResponse = await paypal.createOrder(price);
  console.log(orderResponse);

  expect(orderResponse).toHaveProperty("id");
  expect(orderResponse).toHaveProperty("status");
  expect(orderResponse.status).toBe("CREATED");
});

test("simulate capturing a payment from an order", async () => {
  const orderId = "100";

  // Mock the method AND its return value
  const mockCapturePayment = jest
    .spyOn(paypal, "capturePayment")
    .mockResolvedValue({
      status: "COMPLETED",
      id: orderId,
      payment_source: { paypal: {} },
      purchase_units: [{ amount: { value: "100.00" } }],
    });

  const captureResponse = await paypal.capturePayment(orderId);

  console.log("Capture Response:", captureResponse);
  expect(captureResponse).toHaveProperty("status", "COMPLETED");

  mockCapturePayment.mockRestore();
});
