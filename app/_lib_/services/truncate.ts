export function truncate(str: string, maxLen: number = 20) {
  if (str.length <= maxLen) {
    return str;
  }
  const subStr: string = str.slice(0, maxLen);
  let lastIndex: number = subStr.lastIndexOf(" ");

  if (lastIndex === -1 || str.charAt(maxLen) === " ") lastIndex = maxLen;
  else {
    const nextIndex = str.indexOf(" ", maxLen);
    lastIndex = nextIndex === -1 ? str.length : nextIndex;
  }
  return `${str.slice(0, lastIndex)}...`;
}
/*
Функция полезна для форматирования текстовых превью, но есть более современные альтернативы:

1. CSS-решение (предпочтительно):
```css
.truncate {
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}
```

2. Библиотеки:
- `truncate-markup`: Поддерживает HTML
- `lodash.truncate`: Гибкая настройка
- `text-ellipsis`: Легковесное решение

3. Встроенное решение браузера:
```typescript
const truncated = new Intl.Segmenter().segment(text).toArray().slice(0, maxLength).join('')
```

CSS-решение обычно предпочтительнее, так как работает без JavaScript и визуально приятнее.
 */
