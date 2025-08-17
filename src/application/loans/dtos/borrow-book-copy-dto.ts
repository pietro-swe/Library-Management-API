import { createZodDto } from "nestjs-zod";
import z from "zod";

export const borrowBookCopySchema = z.object({
  patronID: z.string().uuid(),
  copyID: z.string().uuid(),
  dueDate: z.coerce.date(),
});

export class BorrowBookCopyDTO extends createZodDto(borrowBookCopySchema) {}
