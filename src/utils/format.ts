export const accuracyColor = (accuracy: number): string =>
  accuracy > 70 ? '#00ff00' : accuracy > 40 ? '#ffb300' : '#ff0000';
