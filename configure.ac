#
# Copyright (C) 2011 Sunil Mohan Adapa <sunil@medhas.org>.
# Copyright (C) 2011 O S K Chaitanya <osk@medhas.org>.
#
# Author: Sunil Mohan Adapa <sunil@medhas.org>
#         O S K Chaitanya <osk@medhas.org>
#
# This file is part of GNOME Nonogram.
#
# GNOME Nonogram is free software: you can redistribute it and/or modify
# it under the terms of the GNU General Public License as published by
# the Free Software Foundation, either version 3 of the License, or
# (at your option) any later version.
#
# GNOME Nonogram is distributed in the hope that it will be useful,
# but WITHOUT ANY WARRANTY; without even the implied warranty of
# MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
# GNU General Public License for more details.
#
# You should have received a copy of the GNU General Public License
# along with GNOME Nonogram. If not, see <http://www.gnu.org/licenses/>.
#

AC_INIT([gnome-nonogram], [0.7])

AM_INIT_AUTOMAKE
AM_SILENT_RULES([yes])
AC_PROG_CC_C99
AC_PROG_SED
AC_PROG_LIBTOOL
PKG_PROG_PKG_CONFIG

PKG_CHECK_MODULES(SEED, seed >= 3.2, , AC_MSG_ERROR([libseed-gtk3-dev not installed]))
AC_SUBST(SEED_CFLAGS)
AC_SUBST(SEED_LIBS)

PKG_CHECK_MODULES(GTK, gtk+-3.0)
AC_SUBST(GTK_CFLAGS)
AC_SUBST(GTK_LIBS)

# Documentation
GNOME_DOC_INIT([0.17.2])

# Settings
GLIB_GSETTINGS

AC_CONFIG_FILES([
    Makefile
    data/Makefile
    data/icons/Makefile
    data/puzzles/Makefile
    data/puzzles/0010_Tutorial/Makefile
    data/puzzles/0020_Default/Makefile
    data/ui/Makefile
    help/Makefile
    src/seed/Makefile
    src/Makefile
])
AC_OUTPUT
