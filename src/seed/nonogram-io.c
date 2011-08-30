#include <glib.h>
#include <gdk-pixbuf/gdk-pixbuf.h>
#include <seed.h>

static GdkPixbuf * load_puzzle_file(guchar *path,
                                    SeedContext ctx,
                                    SeedException *exception);
static SeedValue puzzle_new_from_pixbuf(const GdkPixbuf *pixbuf,
                                        SeedContext ctx,
                                        SeedException *exception);

SeedValue
load_puzzle(SeedContext ctx,
            SeedObject function,
            SeedObject this_object,
            gsize argument_count,
            const SeedValue arguments[],
            SeedException *exception)
{
  guchar *path;
  GdkPixbuf *pixbuf;
  SeedValue puzzle;

  // FIXME: Use CHECK_ARG_COUNT macro instead.
  // Currently, including seed-module.h results in build failure because
  // of mismatched include path and location of header file.
  if (argument_count != 1)
    {
      seed_make_exception(ctx, exception, "ArgumentError",
                          "wrong number of arguments; expected %d, got %d",
                          1, argument_count);
      return seed_make_undefined(ctx);
    }

  path = seed_value_to_string(ctx, arguments[0], exception);

  g_print("Path is '%s'\n", path);

  pixbuf = load_puzzle_file(path, ctx, exception);
  if (pixbuf == NULL)
    return seed_make_undefined(ctx);

  g_print("Puzzle image loaded\n");

  puzzle = puzzle_new_from_pixbuf(pixbuf, ctx, exception);
  if (puzzle == NULL)
    return seed_make_undefined(ctx);

  g_print("Puzzle array created\n");

  g_free(path);

  return puzzle;
}

static GdkPixbuf *
load_puzzle_file(guchar * path,
                 SeedContext ctx,
                 SeedException *exception) {
  GError *error = NULL;
  GdkPixbuf *pixbuf = gdk_pixbuf_new_from_file(path, &error);
  if (pixbuf == NULL)
    {
      char *error_type = "PuzzleLoadFileError";
      if (error->domain == GDK_PIXBUF_ERROR)
        error_type = "PuzzleLoadImageError";

      seed_make_exception(ctx, exception, error_type, error->message);
      g_error_free(error);
      return NULL;
    }

  return pixbuf;
}

static SeedValue
puzzle_new_from_pixbuf(const GdkPixbuf *pixbuf,
                       SeedContext ctx,
                       SeedException *exception) {
  int width = gdk_pixbuf_get_width(pixbuf);
  int height = gdk_pixbuf_get_height(pixbuf);
  int x, y;

  SeedValue puzzle_seed_array;
  SeedValue puzzle[height];
  for (y = 0; y < height; y++) {
    SeedValue row[width];
    for (x = 0; x < width; x++) {
      row[x] = seed_value_from_int(ctx, 3, exception);
      if (row[x] == NULL)
        return NULL;
    }
    puzzle[y] = seed_make_array(ctx, row, width, exception);
    if (puzzle[y] == NULL)
      return NULL;
  }

  puzzle_seed_array = seed_make_array(ctx, puzzle, height, exception);
  return puzzle_seed_array;
}

seed_static_function static_functions[] = {
  {"load_puzzle", load_puzzle, 0}
};

SeedObject
seed_module_init(SeedEngine *engine)
{
  SeedObject nonogram_io;
  SeedGlobalContext *ctx = engine->context;

  seed_class_definition class_def = seed_empty_class;
  class_def.static_functions = static_functions;

  SeedClass nonogram_io_class = seed_create_class(&class_def);

  nonogram_io = seed_make_object(ctx, nonogram_io_class, NULL);
  seed_value_protect(ctx, nonogram_io);

  return nonogram_io;
}
