import { formatNumber, formatTenths } from "../../src/format";

it("writes whole numbers with their thousands apart", () => {
  expect(formatNumber(1250)).toBe("1,250");
  expect(formatNumber(0)).toBe("0");
});

it("writes tenths with one decimal", () => {
  expect(formatTenths(13)).toBe("1.3");
  expect(formatTenths(78.4)).toBe("7.8");
  expect(formatTenths(80)).toBe("8.0");
});
