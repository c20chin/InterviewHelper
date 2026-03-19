export function exportData(): string {
  const data = {
    bip_topics: JSON.parse(localStorage.getItem('bip_topics') || 'null'),
    bip_practice_log: JSON.parse(localStorage.getItem('bip_practice_log') || 'null'),
    bip_goals: JSON.parse(localStorage.getItem('bip_goals') || 'null'),
  };
  return JSON.stringify(data, null, 2);
}

export function importData(json: string): boolean {
  try {
    const data = JSON.parse(json);
    if (data.bip_topics) localStorage.setItem('bip_topics', JSON.stringify(data.bip_topics));
    if (data.bip_practice_log) localStorage.setItem('bip_practice_log', JSON.stringify(data.bip_practice_log));
    if (data.bip_goals) localStorage.setItem('bip_goals', JSON.stringify(data.bip_goals));
    return true;
  } catch {
    return false;
  }
}
