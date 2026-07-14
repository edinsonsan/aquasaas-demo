// AquaSaas Shared State Manager
// Persists prototype data in localStorage for interactive demonstration

(function() {
    const DEFAULT_CLIENTS = [
        { id: 1, nombre: "Bodega Brasil", direccion: "Av. Brasil 328, Sullana", precio: 4.00, stock: 25, celular: "987654321", balanceInicial: 0, deuda: 0 },
        { id: 2, nombre: "Digna Viera", direccion: "Urb. Nuevo Mariátegui", precio: 5.00, stock: 4, celular: "912345678", balanceInicial: 0, deuda: 0 },
        { id: 3, nombre: "Grifo Central", direccion: "Trv. Condor", precio: 4.00, stock: 20, celular: "945612378", balanceInicial: 0, deuda: 0 },
        { id: 4, nombre: "Francisco Pizarro", direccion: "Luis Paredes Mza C.", precio: 4.00, stock: 0, celular: "933221100", balanceInicial: 0, deuda: 0 },
        { id: 5, nombre: "Julia Castro", direccion: "Av. Principal 123", precio: 5.00, stock: 4, celular: "999888777", balanceInicial: 4, deuda: 15.00 }
    ];

    const DEFAULT_EXPENSES = [
        { id: 1, categoria: "Insumos", descripcion: "Compra de millar de tapas", fecha: "Hoy, 10:30 AM", monto: 35.00 },
        { id: 2, categoria: "Logística", descripcion: "Combustible Ruta Sur (Carlos)", fecha: "Hoy, 12:15 PM", monto: 40.00 },
        { id: 3, categoria: "Insumos", descripcion: "Rollo de termoencogibles", fecha: "Hoy, 02:00 PM", monto: 21.00 },
        { id: 4, categoria: "Planilla", descripcion: "Adelanto repartidor (Juan)", fecha: "Hoy, 03:45 PM", monto: 80.00 }
    ];

    const DEFAULT_DELIVERIES = [
        { name: "Francisco Pizarro", address: "Luis Paredes Mza C", price: 4.00, bidones: 3, estado: "pendiente" },
        { name: "Eufemia (Crédito)", address: "Anotar en cuenta", price: 5.00, bidones: 2, estado: "pendiente" }
    ];

    const DEFAULT_NOTIFICATIONS = [
        { text: "Carlos Ruiz inició su ruta en Sullana Sur", time: "Hace 1 hora" },
        { text: "Bodega Brasil solicita recarga de 10 bidones", time: "Hace 2 horas" }
    ];

    const DEFAULT_TRANSACTIONS = {
        5: [ // Julia Castro initial transactions
            { fecha: "Hoy, 10:00 AM", accion: "Entrega", detalle: "Dejó 2 llenos, Recibió 0 vacíos (Fío)", monto: 10.00, tipoMonto: "Deuda", envases: "+2 Bidones prestados", tipoEnvases: "danger" },
            { fecha: "Ayer, 04:00 PM", accion: "Abono", detalle: "Pagó deuda pendiente", monto: 5.00, tipoMonto: "Ingreso", envases: "0", tipoEnvases: "normal" },
            { fecha: "Hace 3 días", accion: "Devolución", detalle: "Entregó 1 bidón vacío", monto: 0.00, tipoMonto: "normal", envases: "-1 Bidón prestado", tipoEnvases: "success" }
        ]
    };

    const AquaState = {
        init: function() {
            if (!localStorage.getItem("aquasaas_clients")) {
                localStorage.setItem("aquasaas_clients", JSON.stringify(DEFAULT_CLIENTS));
            }
            if (!localStorage.getItem("aquasaas_expenses")) {
                localStorage.setItem("aquasaas_expenses", JSON.stringify(DEFAULT_EXPENSES));
            }
            if (!localStorage.getItem("aquasaas_deliveries")) {
                localStorage.setItem("aquasaas_deliveries", JSON.stringify(DEFAULT_DELIVERIES));
            }
            if (!localStorage.getItem("aquasaas_notifications")) {
                localStorage.setItem("aquasaas_notifications", JSON.stringify(DEFAULT_NOTIFICATIONS));
            }
            if (!localStorage.getItem("aquasaas_transactions")) {
                localStorage.setItem("aquasaas_transactions", JSON.stringify(DEFAULT_TRANSACTIONS));
            }
            if (!localStorage.getItem("aquasaas_income_base")) {
                localStorage.setItem("aquasaas_income_base", "845.00");
            }
            if (!localStorage.getItem("aquasaas_selected_client_id")) {
                localStorage.setItem("aquasaas_selected_client_id", "5");
            }
            if (!localStorage.getItem("aquasaas_active_role")) {
                localStorage.setItem("aquasaas_active_role", "admin");
            }
        },

        getClients: function() {
            this.init();
            return JSON.parse(localStorage.getItem("aquasaas_clients"));
        },

        saveClients: function(clients) {
            localStorage.setItem("aquasaas_clients", JSON.stringify(clients));
        },

        addClient: function(client) {
            const clients = this.getClients();
            client.id = clients.length > 0 ? Math.max(...clients.map(c => c.id)) + 1 : 1;
            clients.push(client);
            this.saveClients(clients);

            // Add initial transaction if there is debt or initial bottles
            if (parseFloat(client.deuda) > 0 || parseInt(client.balanceInicial) > 0) {
                this.addTransaction(client.id, {
                    fecha: "Hoy (Registro)",
                    accion: "Balance Inicial",
                    detalle: `Registro inicial de cliente. Precio asignado S/ ${parseFloat(client.precio).toFixed(2)}`,
                    monto: parseFloat(client.deuda),
                    tipoMonto: parseFloat(client.deuda) > 0 ? "Deuda" : "normal",
                    envases: parseInt(client.balanceInicial) > 0 ? `+${client.balanceInicial} Bidones prestados` : "0",
                    tipoEnvases: parseInt(client.balanceInicial) > 0 ? "danger" : "normal"
                });
            }
            return client;
        },

        updateClient: function(updatedClient) {
            const clients = this.getClients();
            const index = clients.findIndex(c => c.id == updatedClient.id);
            if (index !== -1) {
                clients[index] = { ...clients[index], ...updatedClient };
                this.saveClients(clients);
            }
        },

        getExpenses: function() {
            this.init();
            return JSON.parse(localStorage.getItem("aquasaas_expenses"));
        },

        saveExpenses: function(expenses) {
            localStorage.setItem("aquasaas_expenses", JSON.stringify(expenses));
        },

        addExpense: function(expense) {
            const expenses = this.getExpenses();
            expense.id = expenses.length > 0 ? Math.max(...expenses.map(e => e.id)) + 1 : 1;
            expenses.unshift(expense); // Put new expenses at the top
            this.saveExpenses(expenses);
            return expense;
        },

        updateExpense: function(updatedExpense) {
            const expenses = this.getExpenses();
            const index = expenses.findIndex(e => e.id == updatedExpense.id);
            if (index !== -1) {
                expenses[index] = { ...expenses[index], ...updatedExpense };
                this.saveExpenses(expenses);
            }
        },

        getDeliveries: function() {
            this.init();
            return JSON.parse(localStorage.getItem("aquasaas_deliveries"));
        },

        saveDeliveries: function(deliveries) {
            localStorage.setItem("aquasaas_deliveries", JSON.stringify(deliveries));
        },

        updateDelivery: function(name, status) {
            const deliveries = this.getDeliveries();
            const delivery = deliveries.find(d => d.name === name || d.name.startsWith(name));
            if (delivery) {
                delivery.estado = status;
                this.saveDeliveries(deliveries);

                // If confirmed, update income and client stock
                if (status === "entregado") {
                    // Update client stock in client list
                    const clients = this.getClients();
                    const client = clients.find(c => c.nombre === name || c.nombre.startsWith(name));
                    if (client) {
                        client.stock = (parseInt(client.stock) || 0) + parseInt(delivery.bidones);
                        this.updateClient(client);
                    }

                    // Add notification
                    this.addNotification({
                        text: `Repartidor Carlos Ruiz entregó ${delivery.bidones} bidones a ${delivery.name} (Cobrado: S/ ${(delivery.price * delivery.bidones).toFixed(2)})`,
                        time: "Hace unos instantes"
                    });
                } else if (status === "deuda") {
                    // Update client debt and stock
                    const clients = this.getClients();
                    const client = clients.find(c => c.nombre === name || c.nombre.startsWith(name) || name.startsWith(c.nombre));
                    if (client) {
                        const debtAmt = delivery.price * delivery.bidones;
                        client.deuda = (parseFloat(client.deuda) || 0) + debtAmt;
                        client.stock = (parseInt(client.stock) || 0) + parseInt(delivery.bidones);
                        this.updateClient(client);

                        // Add transaction record
                        this.addTransaction(client.id, {
                            fecha: "Hoy, Justo ahora",
                            accion: "Entrega",
                            detalle: `Dejó ${delivery.bidones} llenos, fío el pago`,
                            monto: debtAmt,
                            tipoMonto: "Deuda",
                            envases: `+${delivery.bidones} Bidones prestados`,
                            tipoEnvases: "danger"
                        });
                    }

                    // Add notification
                    this.addNotification({
                        text: `Deuda registrada: ${delivery.name} debe S/ ${(delivery.price * delivery.bidones).toFixed(2)} por entrega de ${delivery.bidones} bidones`,
                        time: "Hace unos instantes"
                    });
                }
            }
        },

        getNotifications: function() {
            this.init();
            return JSON.parse(localStorage.getItem("aquasaas_notifications"));
        },

        addNotification: function(notification) {
            const notifications = this.getNotifications();
            notifications.unshift(notification);
            localStorage.setItem("aquasaas_notifications", JSON.stringify(notifications));
            
            // Dispatch custom event to let other components know
            window.dispatchEvent(new Event('aquasaas_notification_added'));
        },

        getTransactions: function(clientId) {
            this.init();
            const txMap = JSON.parse(localStorage.getItem("aquasaas_transactions")) || {};
            return txMap[clientId] || [];
        },

        addTransaction: function(clientId, tx) {
            this.init();
            const txMap = JSON.parse(localStorage.getItem("aquasaas_transactions")) || {};
            if (!txMap[clientId]) {
                txMap[clientId] = [];
            }
            txMap[clientId].unshift(tx);
            localStorage.setItem("aquasaas_transactions", JSON.stringify(txMap));
        },

        getIncomeSum: function() {
            this.init();
            let base = parseFloat(localStorage.getItem("aquasaas_income_base")) || 845.00;
            
            // Add confirmed deliveries cash (excluding debt deliveries!)
            const deliveries = this.getDeliveries();
            deliveries.forEach(d => {
                if (d.estado === "entregado") {
                    base += (d.price * d.bidones);
                }
            });
            return base;
        },

        getExpensesSum: function() {
            const expenses = this.getExpenses();
            return expenses.reduce((sum, e) => sum + parseFloat(e.monto), 0);
        },

        getNetIncome: function() {
            return this.getIncomeSum() - this.getExpensesSum();
        },

        getBidonesPrestadosSum: function() {
            const clients = this.getClients();
            return clients.reduce((sum, c) => sum + (parseInt(c.stock) || 0), 0);
        },

        getSelectedClientId: function() {
            this.init();
            return localStorage.getItem("aquasaas_selected_client_id") || "5";
        },

        setSelectedClientId: function(id) {
            localStorage.setItem("aquasaas_selected_client_id", id.toString());
        },

        getActiveRole: function() {
            this.init();
            return localStorage.getItem("aquasaas_active_role") || "admin";
        },

        setActiveRole: function(role) {
            localStorage.setItem("aquasaas_active_role", role);
            window.dispatchEvent(new Event('aquasaas_role_changed'));
        }
    };

    // Initialize immediately
    AquaState.init();
    window.AquaState = AquaState;
})();
