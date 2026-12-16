# Карта рекомендаций главной (U1–U11 из ux/demo-home.md п. 9)

`recommendations[]` в `client.json` пока пусты, поэтому `data-rec` на странице не стоит. Ведущий проставляет id (`data-rec="R-00N"`) на элементы из колонки «Элемент» после записи рекомендаций в `client.json`.

| Проблема | Что решает на главной | Элемент (файл · селектор) |
|---|---|---|
| U1 — на мобильном CTA ниже первого экрана, в шапке нет CTA | Кнопка «Урок безкоштовно» и иконка телефона в закреплённой шапке; основная кнопка в первом экране | `src/components/Header.astro` · `a.header-cta`, `a.header-phone`; `src/components/Hero.astro` · `.hero__actions a.btn` |
| U2 — верхняя полоса e-mail + соцсети съедает мобильный экран | Полосы нет: в шапке только логотип, телефон, CTA, меню; соцсети и e-mail — в контактах и футере | `src/components/Header.astro` · `header#header`; `src/components/Footer.astro` · `ul.foot__social` |
| U3 — нет пути «по возрасту», телефон просят до выбора курса | Шкала возраста 7–17 в первом экране → карта курсов с выбранным возрастом → кнопка «Безкоштовний урок для N років» (возраст подставляется в форму) | `src/components/Hero.astro` · `.scale__track` (`a.seg[data-age]`); `src/components/Courses.astro` · `.cswitch`, `.cmap`, `a[data-age-cta]` |
| U4 — «Англійська» спрятана в подменю, «Вакансії» в главном меню | Меню из 6 якорей с «Англійська» на первом уровне; «Вакансії», «Медіацентр», «Кабінет учня» — в футере (FutureLink) | `src/components/Header.astro` · `nav.nav`, `details.menu nav`; `src/components/Footer.astro` · `ul.foot__pages` |
| U5 — селектор міста без адресов и страницы контактов | Без селектора: указатель міст (C-020) с поиском на клиенте, «Адресу найближчої школи підкаже менеджер» + телефон; FutureLink «Знайти адресу школи» | `src/components/Format.astro` · `.format__city`, `[data-cities]` |
| U6 — страницы змін табору без входящих ссылок | В демо — актуальные зміни строками с FutureLink «Детальніше»; ссылки на `/camps/<slug>/` — в FULL | `src/components/Camps.astro` · `li.camp` |
| U7 — битая внутренняя ссылка в медиацентре | В демо не показывается (FULL) | — |
| U8 — «Перші результати через 4 тижні» без подтверждения | Обещание не используется; вместо него факты C-008 и C-009 | `src/components/Hero.astro` · `.hero__lead`; `src/components/Format.astro` · `.format__statement` |
| U9 — цен нет | Честное объяснение цены у CTA курсов, в `#trial` и в FAQ | `src/components/Courses.astro` · `.courses__price`; `src/components/Trial.astro` · `.trial__text`; `src/components/Faq.astro` · первый `details.qa` |
| U10 — опечатка в H1 табору | Название змін и H2 блока табору без опечатки | `src/components/Camps.astro` · `#camps h2`, `.camp__name` |
| U11 — ліцензія только картинками | Номер і дата ліцензії текстом: «№ 424», «Освітня ліцензія КМДА від 18.02.2022» | `src/components/Trust.astro` · `.trust__doc` (также строка доверия `Hero.astro` · `.hero__trust`) |
