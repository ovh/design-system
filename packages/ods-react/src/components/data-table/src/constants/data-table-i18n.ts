import { LOCALE } from '../../../../utils/locales';

enum DATA_TABLE_I18N {
  selectAllRows = 'dataTable.selection.selectAllRows',
  selectRow = 'dataTable.selection.selectRow',
  selectionColumn = 'dataTable.selection.column',
  sortableColumn = 'dataTable.column.sortable',
}

const TRANSLATION = {
  [DATA_TABLE_I18N.selectAllRows]: {
    [LOCALE.de]: 'Alle Zeilen auswählen',
    [LOCALE.en]: 'Select all rows',
    [LOCALE.es]: 'Seleccionar todas las filas',
    [LOCALE.fr]: 'Sélectionner toutes les lignes',
    [LOCALE.it]: 'Seleziona tutte le righe',
    [LOCALE.nl]: 'Alle rijen selecteren',
    [LOCALE.pl]: 'Zaznacz wszystkie wiersze',
    [LOCALE.pt]: 'Selecionar todas as linhas',
  },
  [DATA_TABLE_I18N.selectRow]: {
    [LOCALE.de]: 'Zeile auswählen',
    [LOCALE.en]: 'Select row',
    [LOCALE.es]: 'Seleccionar fila',
    [LOCALE.fr]: 'Sélectionner la ligne',
    [LOCALE.it]: 'Seleziona riga',
    [LOCALE.nl]: 'Rij selecteren',
    [LOCALE.pl]: 'Zaznacz wiersz',
    [LOCALE.pt]: 'Selecionar linha',
  },
  [DATA_TABLE_I18N.selectionColumn]: {
    [LOCALE.de]: 'Auswahl',
    [LOCALE.en]: 'Selection',
    [LOCALE.es]: 'Selección',
    [LOCALE.fr]: 'Sélection',
    [LOCALE.it]: 'Selezione',
    [LOCALE.nl]: 'Selectie',
    [LOCALE.pl]: 'Zaznaczenie',
    [LOCALE.pt]: 'Seleção',
  },
  [DATA_TABLE_I18N.sortableColumn]: {
    [LOCALE.de]: 'Sortierbare Spalte',
    [LOCALE.en]: 'Sortable column',
    [LOCALE.es]: 'Columna ordenable',
    [LOCALE.fr]: 'Colonne triable',
    [LOCALE.it]: 'Colonna ordinabile',
    [LOCALE.nl]: 'Sorteerbare kolom',
    [LOCALE.pl]: 'Kolumna z możliwością sortowania',
    [LOCALE.pt]: 'Coluna ordenável',
  },
};

export {
  DATA_TABLE_I18N,
  TRANSLATION,
};
