import logging

from flask import Flask, jsonify

from .routes import admin, health, session, shipments


def create_app() -> Flask:
    logging.basicConfig(level=logging.INFO, format="%(asctime)s %(name)s %(levelname)s %(message)s")
    app = Flask(__name__)
    app.config["MAX_CONTENT_LENGTH"] = 256 * 1024

    app.register_blueprint(health.bp)
    app.register_blueprint(session.bp, url_prefix="/api")
    app.register_blueprint(shipments.bp, url_prefix="/api/shipments")
    app.register_blueprint(admin.bp, url_prefix="/api/admin")

    @app.errorhandler(500)
    def internal_error(_err):
        return jsonify(error="internal_error"), 500

    return app
