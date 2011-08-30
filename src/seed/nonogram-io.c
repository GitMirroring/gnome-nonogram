#include <glib.h>
#include <gdk-pixbuf/gdk-pixbuf.h>
#include <seed.h>

static GdkPixbuf * load_puzzle_file(guchar * path,
                                    SeedContext ctx,
                                    SeedException * exception);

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

  g_print("Puzzle loaded\n");

  g_free(path);

  return seed_make_null(ctx);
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
