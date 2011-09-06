/*
* Copyright (C) 2011 Sunil Mohan Adapa <sunil@medhas.org>.
* Copyright (C) 2011 O S K Chaitanya <oskchaitanya@gmail.com>.
*
* Author: Sunil Mohan Adapa <sunil@medhas.org>
*         O S K Chaitanya <oskchaitanya@gmail.com>
*
* This file is part of GNOME Nonogram.
*
* GNOME Nonogram is free software: you can redistribute it and/or modify
* it under the terms of the GNU General Public License as published by
* the Free Software Foundation, either version 3 of the License, or
* (at your option) any later version.
*
* GNOME Nonogram is distributed in the hope that it will be useful,
* but WITHOUT ANY WARRANTY; without even the implied warranty of
* MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
* GNU General Public License for more details.
*
* You should have received a copy of the GNU General Public License
* along with GNOME Nonogram. If not, see <http://www.gnu.org/licenses/>.
*/

const Gtk = imports.gi.Gtk;
const GObject = imports.gi.GObject;

ClueTable = new GType(_ClueTable = {
    parent: Gtk.Table.type,
    name: "ClueTable",

    _BACKGROUND_COLOR: 0xffffffff,
    _NO_COLOR: -1,

    _solutionPuzzlePixels: null,
    _numPixelRows: null,
    _numPixelColumns: null,

    _clues: null,
    _numClueLines: null,
    _maxClueLineLength: null,

    class_init: function(klass, prototype) {
        prototype._BACKGROUND_COLOR = _ClueTable._BACKGROUND_COLOR;
        prototype._NO_COLOR = _ClueTable._NO_COLOR;

        prototype._solutionPuzzlePixels = _ClueTable._solutionPuzzlePixels;
        prototype._numPixelRows = _ClueTable._numPixelRows;
        prototype._numPixelColumns = _ClueTable._numPixelColumns;

        prototype._clues = _ClueTable._clues;
        prototype._numClueLines = _ClueTable._numClueLines;
        prototype._maxClueLineLength = _ClueTable._maxClueLineLength;

        prototype.setSolutionPuzzlePixels = _ClueTable.setSolutionPuzzlePixels;
        prototype._resize = _ClueTable._resize;
        prototype._addLabel = _ClueTable._addLabel;
        prototype._generateClues = _ClueTable._generateClues;
        prototype._generateSingleLineClues = _ClueTable._generateSingleLineClues;
        prototype._populateClues = _ClueTable._populateClues;
    },

    init: function() {
    },

    setSolutionPuzzlePixels: function(solutionPuzzlePixels) {
        this._solutionPuzzlePixels = solutionPuzzlePixels;
        this._numPixelRows = this._solutionPuzzlePixels.length;
        this._numPixelColumns = this._solutionPuzzlePixels[0].length;

        this._generateClues();

        // Remove existing children
        this.foreach(
            function(child) {
                child.get_parent().remove(child);
            }
        );

        // Find new dimensions
        this._numClueLines = this._clues.length;
        this._maxClueLineLength = 0;
        for (var i = 0; i < this._numClueLines; ++i) {
            if (this._maxClueLineLength < this._clues[i].length)
                this._maxClueLineLength = this._clues[i].length;
        }

        this._resize();

        // Create new children
        this._populateClues();

        // Show the new children
        this.show_all();
    },

    _resize: function() {
        // Virtual function: override in derived class
    },

    _addLabel: function(label, clueLineIndex, clueIndex) {
        // Virtual function: override in derived class
    },

    _generateClues: function() {
        // Virtual function: override in derived class
        this._clues = null;
    },

    _generateSingleLineClues: function(puzzlePixels,
                                       rowStart, columnStart,
                                       rowIncrement, columnIncrement) {
        var singleLineClues = [];
        var currentColor = this._BACKGROUND_COLOR;
        var currentCount = 0;

        for (var x = columnStart, y = rowStart;
            x < this._numPixelColumns && y < this._numPixelRows;
            x += columnIncrement, y += rowIncrement) {
            if (puzzlePixels[y][x] == currentColor) {
                currentCount++;
            }
            else {
                if (currentColor != this._BACKGROUND_COLOR
                    && currentColor != this._NO_COLOR) {
                    singleLineClues.push({color: currentColor,
                                          count: currentCount});
                }

                currentColor = puzzlePixels[y][x];
                currentCount = 1;
            }
        }

        if (currentColor != this._BACKGROUND_COLOR
            && currentColor != this._NO_COLOR) {
            singleLineClues.push({color: currentColor,
                                  count: currentCount});
        }

        return singleLineClues;
    },

    _populateClues: function() {
        for (var clueLineIndex = 0; clueLineIndex < this._numClueLines; ++clueLineIndex) {
            var array = this._clues[clueLineIndex];

            for (var clueIndex = 0; clueIndex < this._maxClueLineLength; ++clueIndex) {
                var labelText = " ";
                var arrayIndex = clueIndex - this._maxClueLineLength + array.length;
                if (arrayIndex >= 0) {
                    labelText = array[arrayIndex].count.toString();

                    var labelColor = array[arrayIndex].color.toString(16);
                    labelColor = "00000000".slice(0, -labelColor.length)
                                    + labelColor;
                    labelColor = labelColor.slice(0, -2);

                    labelText = "<span color='#"
                                    + labelColor
                                    + "'><big>"
                                    + labelText
                                    + "</big></span>";
                }

                var label = new Gtk.Label({
                                              label: labelText,
                                              xalign: this.labelTextXAlign,
                                              use_markup: true
                                          });

                this._addLabel(label, clueLineIndex, clueIndex);
            }
        }
    }
});

RowClueTable = new GType(_RowClueTable = {
    parent: ClueTable.type,
    name: "RowClueTable",
    class_init: function(klass, prototype) {
        prototype.labelTextXAlign = 1.0;

        prototype._resize = _RowClueTable._resize;
        prototype._addLabel = _RowClueTable._addLabel;
        prototype._generateClues = _RowClueTable._generateClues;
    },

    _resize: function() {
        this.resize(this._numClueLines, this._maxClueLineLength);
    },

    _addLabel: function(label, clueLineIndex, clueIndex) {
        var x = clueIndex;
        var y = clueLineIndex;

        this.attach(label,
                    x, x + 1,
                    y, y + 1,
                    Gtk.AttachOptions.EXPAND |
                    Gtk.AttachOptions.FILL,
                    Gtk.AttachOptions.EXPAND |
                    Gtk.AttachOptions.FILL,
                    0, 0);
    },

    _generateClues: function() {
        this._clues = [];
        for (var y = 0; y < this._numPixelRows; ++y) {
            var singleRowClues =
                this._generateSingleLineClues(this._solutionPuzzlePixels,
                                              y, 0, 0, 1);

            this._clues.push(singleRowClues);
        }
    }
});

ColumnClueTable = new GType(_ColumnClueTable = {
    parent: ClueTable.type,
    name: "ColumnClueTable",
    class_init: function(klass, prototype) {
        prototype.labelTextXAlign = 0.5;

        prototype._resize = _ColumnClueTable._resize;
        prototype._addLabel = _ColumnClueTable._addLabel;
        prototype._generateClues = _ColumnClueTable._generateClues;
    },

    _resize: function() {
        this.resize(this._maxClueLineLength, this._numClueLines);
    },

    _addLabel: function(label, clueLineIndex, clueIndex) {
        var x = clueLineIndex;
        var y = clueIndex;

        this.attach(label,
                    x, x + 1,
                    y, y + 1,
                    Gtk.AttachOptions.EXPAND |
                    Gtk.AttachOptions.FILL,
                    Gtk.AttachOptions.EXPAND |
                    Gtk.AttachOptions.FILL,
                    0, 0);
    },

    _generateClues: function() {
        this._clues = [];
        for (var x = 0; x < this._numPixelColumns; ++x) {
            var singleColumnClues =
                this._generateSingleLineClues(this._solutionPuzzlePixels,
                                              0, x, 1, 0);

            this._clues.push(singleColumnClues);
        }
    }
});
