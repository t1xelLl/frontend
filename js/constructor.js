(function() {
    'use strict';

    class CampaignTableConstructor {
        constructor() {
            this.form = document.getElementById('campaignTableForm');
            this.generatedTable = document.getElementById('generatedTable');
            this.saveConfigBtn = document.getElementById('saveConfig');
            this.loadConfigBtn = document.getElementById('loadConfig');
            this.resetConfigBtn = document.getElementById('resetConfig');

            this.translations = {
                name: 'Название',
                category: 'Категория',
                progress: 'Прогресс',
                amount: 'Сумма',
                backers: 'Спонсоры',
                deadline: 'Дедлайн',
                status: 'Статус',
                active: 'Активная',
                completed: 'Завершена',
                failed: 'Неудача',
                technology: 'Технологии',
                art: 'Искусство',
                social: 'Социальные',
                education: 'Образование'
            };

            this.init();
        }

        init() {
            this.form.addEventListener('submit', (e) => this.handleFormSubmit(e));
            this.saveConfigBtn.addEventListener('click', () => this.saveConfig());
            this.loadConfigBtn.addEventListener('click', () => this.loadConfig());
            this.resetConfigBtn.addEventListener('click', () => this.resetConfig());

            document.getElementById('table-result').style.display = 'none';

            window.addEventListener('load', () => {
                this.loadConfig();
            });
        }

        handleFormSubmit(e) {
            e.preventDefault();
            this.generateTable();
        }

        generateTable() {
            const formData = new FormData(this.form);
            const config = {
                timeRange: formData.get('timeRange'),
                maxCampaigns: parseInt(formData.get('maxCampaigns')),
                columns: formData.getAll('columns'),
                sortBy: formData.get('sortBy')
            };

            if (config.columns.length === 0) {
                alert('Пожалуйста, выберите хотя бы одну колонку для отображения!');
                return;
            }

            const campaigns = this.generateSampleCampaigns(config);

            if (campaigns.length === 0) {
                this.showNoDataMessage(config);
                return;
            }

            const table = this.createTable(campaigns, config);

            this.generatedTable.innerHTML = '';
            this.generatedTable.appendChild(table);

            document.getElementById('table-result').style.display = 'block';
        }

        generateSampleCampaigns(config) {
            const sampleCampaigns = [
                {
                    name: 'SocialChain - платформа без цензуры',
                    category: 'technology',
                    progress: 75,
                    amount: { collected: 15, goal: 20 },
                    backers: 42,
                    deadline: this.getFutureDate(18),
                    status: 'active',
                    created: this.getPastDate(5)
                },
                {
                    name: 'Цифровое искусство будущего',
                    category: 'art',
                    progress: 120,
                    amount: { collected: 12, goal: 10 },
                    backers: 87,
                    deadline: this.getPastDate(2),
                    status: 'completed',
                    created: this.getPastDate(10)
                },
                {
                    name: 'Чистые океаны с блокчейном',
                    category: 'social',
                    progress: 30,
                    amount: { collected: 3, goal: 10 },
                    backers: 15,
                    deadline: this.getFutureDate(27),
                    status: 'active',
                    created: this.getPastDate(3)
                },
                {
                    name: 'DeFi платформа нового поколения',
                    category: 'technology',
                    progress: 45,
                    amount: { collected: 9, goal: 20 },
                    backers: 31,
                    deadline: this.getFutureDate(45),
                    status: 'active',
                    created: this.getPastDate(7)
                },
                {
                    name: 'VR образование для детей',
                    category: 'education',
                    progress: 25,
                    amount: { collected: 2.5, goal: 10 },
                    backers: 18,
                    deadline: this.getFutureDate(15),
                    status: 'active',
                    created: this.getPastDate(2)
                }
            ];

            let filteredCampaigns = this.filterCampaignsByTimeRange(sampleCampaigns, config.timeRange);

            filteredCampaigns = this.sortCampaigns(filteredCampaigns, config.sortBy);

            return filteredCampaigns.slice(0, config.maxCampaigns);
        }

        filterCampaignsByTimeRange(campaigns, timeRange) {
            const now = new Date();

            switch (timeRange) {
                case 'active':
                    return campaigns.filter(campaign => campaign.status === 'active');
                case 'completed':
                    return campaigns.filter(campaign => campaign.status === 'completed');
                case 'week':
                    const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
                    return campaigns.filter(campaign => new Date(campaign.created) >= weekAgo);
                case 'month':
                    const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
                    return campaigns.filter(campaign => new Date(campaign.created) >= monthAgo);
                default:
                    return campaigns;
            }
        }

        sortCampaigns(campaigns, sortBy) {
            return [...campaigns].sort((a, b) => {
                switch (sortBy) {
                    case 'newest':
                        return new Date(b.created) - new Date(a.created);
                    case 'oldest':
                        return new Date(a.created) - new Date(b.created);
                    case 'progress':
                        return b.progress - a.progress;
                    case 'amount':
                        return b.amount.collected - a.amount.collected;
                    case 'deadline':
                        return new Date(a.deadline) - new Date(b.deadline);
                    default:
                        return 0;
                }
            });
        }

        createTable(campaigns, config) {
            const table = document.createElement('div');
            table.className = 'custom-table modern-table';

            table.style.gridTemplateColumns = config.columns.map(() => '1fr').join(' ');

            this.createTableHeader(table, config);

            this.createTableBody(table, campaigns, config);

            return table;
        }

        createTableHeader(table, config) {
            config.columns.forEach(column => {
                const headerCell = document.createElement('div');
                headerCell.className = 'table-header-cell';
                headerCell.textContent = this.translations[column];
                table.appendChild(headerCell);
            });
        }

        createTableBody(table, campaigns, config) {
            campaigns.forEach(campaign => {
                config.columns.forEach(column => {
                    const cell = document.createElement('div');
                    cell.className = 'table-body-cell';
                    cell.innerHTML = this.getCellContent(campaign, column);
                    table.appendChild(cell);
                });
            });
        }

        getCellContent(campaign, column) {
            switch (column) {
                case 'name':
                    return `<strong>${campaign.name}</strong>`;
                case 'category':
                    return `<span class="category-badge ${campaign.category}">${this.translations[campaign.category]}</span>`;
                case 'progress':
                    return `
                        <div class="progress-container">
                            <div class="progress-text">${campaign.progress}%</div>
                            <progress value="${Math.min(campaign.progress, 100)}" max="100"></progress>
                        </div>
                    `;
                case 'amount':
                    return `${campaign.amount.collected}/${campaign.amount.goal} ETH`;
                case 'backers':
                    return `👥 ${campaign.backers}`;
                case 'deadline':
                    return new Date(campaign.deadline).toLocaleDateString('ru-RU');
                case 'status':
                    return `<span class="status-${campaign.status}">${this.translations[campaign.status]}</span>`;
                default:
                    return '';
            }
        }

        showNoDataMessage(config) {
            const message = document.createElement('div');
            message.className = 'no-data-message';
            message.innerHTML = `
                <div class="no-data-icon">📊</div>
                <h3>Нет данных для отображения</h3>
                <p>Попробуйте изменить параметры фильтрации.</p>
            `;

            this.generatedTable.innerHTML = '';
            this.generatedTable.appendChild(message);
            document.getElementById('table-result').style.display = 'block';
        }

        getFutureDate(days) {
            const date = new Date();
            date.setDate(date.getDate() + days);
            return date.toISOString().split('T')[0];
        }

        getPastDate(days) {
            const date = new Date();
            date.setDate(date.getDate() - days);
            return date.toISOString().split('T')[0];
        }

        saveConfig() {
            const formData = new FormData(this.form);
            const config = {
                timeRange: formData.get('timeRange'),
                maxCampaigns: formData.get('maxCampaigns'),
                columns: formData.getAll('columns'),
                sortBy: formData.get('sortBy')
            };

            localStorage.setItem('campaignTableConfig', JSON.stringify(config));
            alert('Настройки успешно сохранены!');
        }

        loadConfig() {
            const savedConfig = localStorage.getItem('campaignTableConfig');
            if (savedConfig) {
                const config = JSON.parse(savedConfig);

                document.getElementById('timeRange').value = config.timeRange;
                document.getElementById('maxCampaigns').value = config.maxCampaigns;
                document.getElementById('sortBy').value = config.sortBy;

                const checkboxes = document.querySelectorAll('input[name="columns"]');
                checkboxes.forEach(checkbox => {
                    checkbox.checked = config.columns.includes(checkbox.value);
                });

                alert('Настройки успешно загружены!');
            } else {
                alert('Сохраненных настроек не найдено.');
            }
        }

        resetConfig() {
            this.form.reset();
            this.generatedTable.innerHTML = '';
            document.getElementById('table-result').style.display = 'none';
            localStorage.removeItem('campaignTableConfig');
            alert('Настройки сброшены!');
        }
    }

    document.addEventListener('DOMContentLoaded', () => {
        new CampaignTableConstructor();
    });

})();