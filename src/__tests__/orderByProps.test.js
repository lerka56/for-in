import orderByProps from '../index.js';

describe('orderByProps', () => {
  const testObj = {
    name: 'мечник',
    health: 10,
    level: 2,
    attack: 80,
    defence: 40,
  };

  test('should sort properties according to specified order', () => {
    const order = ['name', 'level'];
    const result = orderByProps(testObj, order);

    expect(result).toEqual([
      { key: 'name', value: 'мечник' },
      { key: 'level', value: 2 },
      { key: 'attack', value: 80 },
      { key: 'defence', value: 40 },
      { key: 'health', value: 10 },
    ]);
  });

  test('should handle empty order array', () => {
    const result = orderByProps(testObj, []);

    expect(result).toEqual([
      { key: 'attack', value: 80 },
      { key: 'defence', value: 40 },
      { key: 'health', value: 10 },
      { key: 'level', value: 2 },
      { key: 'name', value: 'мечник' },
    ]);
  });

  test('should handle order with non-existent keys', () => {
    const order = ['nonexistent', 'name', 'alsononexistent'];
    const result = orderByProps(testObj, order);

    expect(result).toEqual([
      { key: 'name', value: 'мечник' },
      { key: 'attack', value: 80 },
      { key: 'defence', value: 40 },
      { key: 'health', value: 10 },
      { key: 'level', value: 2 },
    ]);
  });

  test('should handle partial order', () => {
    const order = ['defence', 'health'];
    const result = orderByProps(testObj, order);

    expect(result).toEqual([
      { key: 'defence', value: 40 },
      { key: 'health', value: 10 },
      { key: 'attack', value: 80 },
      { key: 'level', value: 2 },
      { key: 'name', value: 'мечник' },
    ]);
  });

  test('should handle object with no properties', () => {
    const result = orderByProps({}, ['any']);
    expect(result).toEqual([]);
  });

  test('should throw error for non-object first argument', () => {
    expect(() => orderByProps(null, [])).toThrow('First argument must be an object');
    expect(() => orderByProps(123, [])).toThrow('First argument must be an object');
    expect(() => orderByProps('string', [])).toThrow('First argument must be an object');
  });

  test('should throw error for non-array second argument', () => {
    expect(() => orderByProps(testObj, 'not an array')).toThrow('Second argument must be an array');
    expect(() => orderByProps(testObj, 123)).toThrow('Second argument must be an array');
    expect(() => orderByProps(testObj, {})).toThrow('Second argument must be an array');
  });

  test('should maintain order for duplicate keys in order array', () => {
    const order = ['name', 'level', 'name'];
    const result = orderByProps(testObj, order);

    expect(result).toEqual([
      { key: 'name', value: 'мечник' },
      { key: 'level', value: 2 },
      { key: 'attack', value: 80 },
      { key: 'defence', value: 40 },
      { key: 'health', value: 10 },
    ]);
  });

  test('should handle complex object with different value types', () => {
    const complexObj = {
      z: 1,
      a: 'test',
      m: [1, 2, 3],
      b: { nested: 'object' },
      c: null,
    };
    const order = ['b', 'a'];
    const result = orderByProps(complexObj, order);

    expect(result).toEqual([
      { key: 'b', value: { nested: 'object' } },
      { key: 'a', value: 'test' },
      { key: 'c', value: null },
      { key: 'm', value: [1, 2, 3] },
      { key: 'z', value: 1 },
    ]);
  });
});