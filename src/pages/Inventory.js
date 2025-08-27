import React from 'react';
import { ClipboardList, CheckCircle } from 'lucide-react';
import {
  InventoryContainer,
  PageHeader,
  PlaceholderCard,
  PlaceholderIcon,
  PlaceholderText,
  FeatureList,
  FeatureItem
} from '../styles/InventoryStyles';

const Inventory = () => {
  return (
    <InventoryContainer>
      <PageHeader>
        <h1>Инвентаризация</h1>
        <p>Управление процессами инвентаризации техники</p>
      </PageHeader>

      <PlaceholderCard>
        <PlaceholderIcon>
          <ClipboardList size={64} />
        </PlaceholderIcon>
        <PlaceholderText>
          <h2>Функционал в разработке</h2>
          <p>Страница инвентаризации находится в разработке. Здесь будет реализована логика для:</p>
        </PlaceholderText>
        
        <FeatureList>
          <FeatureItem>
            <CheckCircle size={20} />
            <span>Планирования инвентаризаций</span>
          </FeatureItem>
          <FeatureItem>
            <CheckCircle size={20} />
            <span>Проведения проверок техники</span>
          </FeatureItem>
          <FeatureItem>
            <CheckCircle size={20} />
            <span>Отслеживания результатов</span>
          </FeatureItem>
          <FeatureItem>
            <CheckCircle size={20} />
            <span>Формирования отчетов</span>
          </FeatureItem>
          <FeatureItem>
            <CheckCircle size={20} />
            <span>Управления задачами для сотрудников</span>
          </FeatureItem>
        </FeatureList>
      </PlaceholderCard>
    </InventoryContainer>
  );
};

export default Inventory;
