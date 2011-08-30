#include <glib.h>
#include <seed.h>

SeedValue
hello(SeedContext ctx,
      SeedObject function,
      SeedObject this_object,
      gsize argument_count,
      const SeedValue arguments[],
      SeedException *exception)
{
  g_print("Fufo Mama, seed module\n");

  return seed_make_null(ctx);
}

seed_static_function static_functions[] = {
  {"hello", hello, 0}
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
