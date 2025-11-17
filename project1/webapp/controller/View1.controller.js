sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",
    'sap/ui/model/json/JSONModel'
], function (Controller, Filter, FilterOperator,JSONModel) {

    return Controller.extend("project1.controller.View1", {
        onInit(){
            var oModel = new JSONModel(sap.ui.require.toUrl("project1/controller/data.json"));
            this.getView().setModel(oModel,"stockModel");
        },
        onSearch: function () {

            const selectedKey =
                this.byId("statusFilter").getSelectedKey();

            const table = this.byId("stockTable");
            let filters = [];

            if (selectedKey !== "ALL") {
                filters.push(
                    new Filter("Status", FilterOperator.EQ, selectedKey)
                );
            }

            table.getBinding("items").filter(filters);
        },

        onUpdate: function () {
            this.getOwnerComponent()
                .getRouter()
                .navTo("View2");
        }
    });
});
