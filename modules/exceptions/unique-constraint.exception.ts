
export class UniqueConstraint extends Error {
  constructor(message: string, private readonly previous: Error | null = null) {
    super(message);
  }
}
