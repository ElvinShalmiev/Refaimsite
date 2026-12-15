# REFAIM / רפאים

[Official site](https://elvinshalmiev.github.io/Refaimsite/) · GitHub Pages, main branch, repository root. No build step.

## 1. Public website

- Edit the contact, lineup, links, releases, video IDs and shows in `band.js`. Keep public files together at the repository root. Only publish confirmed details.
- Add each show to `band.shows` with `date` (YYYY-MM-DD), `city`, `venue` and an optional HTTPS `tickets` URL. Dates before the visitor’s current day are hidden. An empty list leaves the live session and booking link visible.
- The track list renders locally. Each pair in `tracks` contains a song name and its start in seconds in the official full-release YouTube video. Use that video’s chapter markers and duration. Desktop visitors can also open the Bandcamp player. Direct platform links are always available. A release ID also names its square WebP cover. The first video is the featured session. YouTube loads when a visitor chooses a video.
- Booking opens a draft in the visitor's mail app. The visitor sends the email. Copy inquiry also works without a configured mail app. No messages are saved by the site.
- `app.js` renders the public page. `styles.js` holds its styles. Keep the social preview, canonical URL and MusicGroup metadata in `index.html` current when changing domains or releases.
- Preview with `python3 -m http.server 8000` from the repository root. Visit http://localhost:8000/ and check both albums, films, downloads, booking, phone layout and keyboard navigation. After pushing, check the Pages workflow and the public URL.
- Keep the HQ files in place. The dashboard uses its own scripts, configuration, and both `site.css` and `hq.css`. Never commit private data or secret keys.

## 2. Закрытый HQ — реальное подключение (обязательно для финансов)
1. Создайте **новый** проект на https://supabase.com/dashboard. Регион и тариф выберите сами. Не используйте существующую рабочую/семейную базу.
2. SQL Editor → New query → вставьте целиком `schema.sql` → Run. Скрипт рассчитан на однократный запуск в новой базе; таблицы не удаляет.
3. Authentication → Providers / Sign In → отключите публичную регистрацию (Allow new users to sign up). Отключите ненужные провайдеры. Создайте индивидуальные учётные записи участников в Authentication → Users → Add user, с уникальными паролями; используйте защищённый канал для передачи временного пароля. Пароли не добавлять в Git. Восстановление пароля через администратора Supabase, отдельного recovery UI нет.
4. Скопируйте UUID каждого пользователя из Authentication → Users. В SQL Editor выполните для каждого (замените значения):

```sql
insert into public.band_members(id,name,role)
values ('UUID-АДМИНИСТРАТОРА','Имя администратора','admin');
insert into public.band_members(id,name,role)
values ('UUID-УЧАСТНИКА','Имя участника','member');
```

5. В Project Settings → API / Data API возьмите Project URL и **publishable key** (`sb_publishable_...`) либо legacy **anon** JWT. Отредактируйте `config.js`:

```js
window.REFAIM_CONFIG = {
  supabaseUrl: 'https://YOUR-PROJECT-REF.supabase.co',
  supabaseKey: 'sb_publishable_YOUR_PUBLIC_KEY'
};
```

6. Закоммитьте только публичный config. Никогда не вставляйте `service_role`, `sb_secret_`, пароль базы, Excel или реальные финансовые записи в GitHub. При отсутствии config вход заблокирован. Обычный участник может читать общие данные, администратор может вносить записи, импортировать и просматривать аудит. Все права проверяются БД через RLS; клиентская форма сама по себе не является защитой.
7. Зайдите по `hq.html`, проверьте вход как admin и как member. Вход без списка `band_members` не даёт доступа. Выйдите и проверьте anon-запрос. Проверьте по `SECURITY-CHECK.md` **до** загрузки финансов. Пароль/токены не хранятся в localStorage; при обновлении вкладки нужно войти повторно. Токен обновляется при запросе, когда срок подходит к концу. Не используйте общий пароль.

### Данные и бухгалтерская логика
Все суммы хранятся в целых агоротах (1 ₪ = 100), без дробных ошибок. Долги и касса — разные показатели. Положительный баланс участника = группа должна участнику; отрицательный = участник должен группе. Каждый расход, оплаченный участником, создаёт кредит плательщику и дебет только утверждённым долям. Разница между суммой долей и расходом не допускается ни UI, ни БД. Расход из общей кассы не начисляет повторно индивидуальные долги. Внесение участником денег в кассу увеличивает его баланс; возврат уменьшает. Данные по старым периодам можно начать с opening_cash/opening_member, чтобы не дублировать их деталями. Запланированные расходы не меняют баланс до фактической оплаты. Отменённые записи (void) остаются в журнале, но исключаются из расчёта. Возвраты не являются новыми расходами.

### Excel
`ledger-template.csv` — заголовки для импорта. Можно открыть в Excel и сохранить как CSV UTF-8 или .xlsx. Поддерживается первый лист стандартного .xlsx без формул; сложные файлы, .xls, формулы, защищённые книги, Excel 1904 и другие нестандартные варианты не поддерживаются. Файл читается локально в браузере. Не более 500 строк / 8 МБ на импорт. У каждого ряда уникальный reference. Участники указываются по точному имени либо UUID. `shares` — `Имя=125.00|Другое имя=125.00`. Пример только для понимания формата, не реальные данные:

```csv
reference,date,type,description,amount_ils,member,shares
DEMO-1,2026-12-02,opening_cash,Starting balance,500,,
DEMO-2,2026-12-02,member_expense,Studio,250,Member A,Member A=125|Member B=125
```

Типы: `opening_cash`, `opening_member`, `member_expense`, `cash_expense`, `income`, `contribution`, `reimbursement`. Даты ISO YYYY-MM-DD (или стандартный серийный номер даты Excel), суммы в ₪ с точкой. Входные данные должны быть предварительно сверены. Экспорт — полный отчёт, включает voided rows и необязательные references; не предназначен для слепого повторного импорта. Для реального Excel нужно согласовать его столбцы, начальные остатки и правила распределения расходов.

## 3. Материалы сайта

- Актуальный текст для прессы хранится в `press-kit.txt`. Полные материалы для прессы доступны по ссылке в `band.js`.
- `archive.json` и `sources.csv` — справочные материалы. Публичная страница берёт данные из `band.js`.
- HQ: ручные snapshots аналитики, задачи, репетиции, концерты, инвентарь как заметки, прогноз расходов, журнал изменений. Нет живых API Spotify for Artists / Google Calendar, автоматической синхронизации магазина, загрузки документов и уведомлений. Это следующие интеграции, требующие доступа и согласования.
- Для реального использования: регулярно делайте резервные копии БД и проверяйте восстановление; ограничьте администраторов, включите MFA для Supabase dashboard, следите за журналами и отзывом пользователей. В этой поставке нет MFA для входа самих участников; если необходимо — реализовать до работы с чувствительными данными.

## 4. Проверка
`node ledger.test.js` — тесты денежной логики, долей, погашения, отмены, CSV и дубликатов. Live Supabase не создан и не проверен с реальными аккаунтами; SQL и правила предоставлены как исходный код, перед эксплуатацией выполнить SECURITY-CHECK.
