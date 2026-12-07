const long = (descriptiveParameter: number): number => descriptiveParameter * descriptiveParameter + descriptiveParameter
export const answer = (input: number): number[] => [long(input) + 123456789, input, input, input, input]
