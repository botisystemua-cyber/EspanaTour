import { Card, CardContent, CardHeader, CardTitle, Badge, Button } from '@/shared/ui';

export function DashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">Дашборд</h1>
          <p className="text-sm text-slate-500">
            Фундамент готовий. Далі — Auth, схема БД, ліди.
          </p>
        </div>
        <Button>Новий лід</Button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stages.map((stage) => (
          <Card key={stage.title}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>{stage.title}</CardTitle>
                <Badge>{stage.count}</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-semibold text-brand-700">{stage.budget}</div>
              <div className="text-xs text-slate-500">середній бюджет</div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

const stages = [
  { title: 'Контакт', count: 0, budget: '—' },
  { title: 'Кваліфікація', count: 0, budget: '—' },
  { title: 'Перегляд', count: 0, budget: '—' },
  { title: 'Угода', count: 0, budget: '—' },
];
