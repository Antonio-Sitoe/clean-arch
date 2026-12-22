import { Hasher } from '@/domain/forum/cryptograph/hasher';

export class FakeHasher implements Hasher {
  async hash(value: string) {
    return `${value}-hashed`;
  }

  async compare(value: string, hashedValue: string) {
    return `${value}-hashed` === hashedValue;
  }
}
