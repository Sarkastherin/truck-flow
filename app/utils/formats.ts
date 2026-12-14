export function formatDateUStoES(value?: string) {
  if (!value) return "-";
  const [year, month, day] = value.split("-");
  return `${day}/${month}/${year}`;
}
export function formatCurrency(value?: number) {
  if (!value) return "$ 0,00";
  return value.toLocaleString("es-AR", {
    style: "currency",
    currency: "ARS",
  });
}
export const formatPhone = (phone: string): string => {
    if (!phone) return "";
    const cleaned = phone.replace(/\D/g, "");
    let workingNumber = cleaned;

    if (cleaned.startsWith("54") && cleaned.length > 11) {
      workingNumber = cleaned.substring(2);
    }

    if (workingNumber.length <= 4) {
      return workingNumber;
    }

    if (workingNumber.length <= 8) {
      return `${workingNumber.slice(0, 4)}-${workingNumber.slice(4)}`;
    }

    if (workingNumber.length <= 10) {
      const areaLength =
        workingNumber.length === 10 && workingNumber.startsWith("0") ? 3 : 2;
      return `${workingNumber.slice(0, areaLength)} ${workingNumber.slice(areaLength, areaLength + 4)}-${workingNumber.slice(areaLength + 4)}`;
    }

    return `${workingNumber.slice(0, 3)} ${workingNumber.slice(3, 5)} ${workingNumber.slice(5, 9)}-${workingNumber.slice(9)}`;
  };